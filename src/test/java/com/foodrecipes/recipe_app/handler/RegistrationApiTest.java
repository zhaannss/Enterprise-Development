package com.foodrecipes.recipe_app.handler;

import com.foodrecipes.recipe_app.config.Application;
import com.foodrecipes.recipe_app.domain.AccountRole;
import com.foodrecipes.recipe_app.persistence.UserAccountRepository;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.web.servlet.MockMvc;

import java.util.UUID;

import static com.foodrecipes.recipe_app.handler.TestTokens.bearer;
import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.not;
import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * Registration against the real chain and PostgreSQL: the account (username + email) lands in app_user
 * and can log in with either the username or the email.
 */
@SpringBootTest(classes = Application.class)
@AutoConfigureMockMvc
class RegistrationApiTest {

    private static final String REGISTER = "/api/v1/auth/register";
    private static final String PREFIX = "regtest-";
    private static final String DOMAIN = "@reg-test.example";

    @Autowired
    private MockMvc mvc;

    @Autowired
    private JdbcTemplate jdbc;

    @Autowired
    private UserAccountRepository users;

    private String username;
    private String email;

    @BeforeEach
    void newAccountNames() {
        removeTestAccounts();
        String id = UUID.randomUUID().toString().substring(0, 8);
        username = PREFIX + id;
        email = "user-" + id + DOMAIN;
    }

    @AfterEach
    void removeTestAccounts() {
        jdbc.update("DELETE FROM app_user WHERE username LIKE ? OR email LIKE ?", PREFIX + "%", "%" + DOMAIN);
    }

    private static String body(String username, String email, String password) {
        return "{\"username\":\"" + username + "\",\"email\":\"" + email + "\",\"password\":\"" + password + "\"}";
    }

    private void registerOk() throws Exception {
        mvc.perform(post(REGISTER).contentType(MediaType.APPLICATION_JSON).content(body(username, email, "secretPass1")))
                .andExpect(status().isCreated());
    }

    private int rows() {
        return jdbc.queryForObject("SELECT count(*) FROM app_user WHERE username = ?", Integer.class, username);
    }

    @Test
    void registeredUserIsStoredWithUsernameAndEmailAsJunior() throws Exception {
        mvc.perform(post(REGISTER).contentType(MediaType.APPLICATION_JSON).content(body(username, email, "secretPass1")))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.username").value(username))
                .andExpect(jsonPath("$.email").value(email))
                .andExpect(jsonPath("$.role").value("JUNIOR"))
                .andExpect(content().string(not(containsString("secretPass1"))));

        assertEquals(1, rows());
        assertEquals(email, jdbc.queryForObject("SELECT email FROM app_user WHERE username = ?", String.class, username));
    }

    @Test
    void canLogInWithTheUsernameOrTheEmail() throws Exception {
        registerOk();

        for (String login : new String[] {username, email, email.toUpperCase()}) {
            mvc.perform(get("/api/me").header("Authorization", bearer(mvc, login, "secretPass1")))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.username").value(username))
                    .andExpect(jsonPath("$.authorities[0]").value("ROLE_JUNIOR"));
        }
    }

    @Test
    void theTokenCarriesTheUsernameNotTheEmail() throws Exception {
        registerOk();
        String token = bearer(mvc, email, "secretPass1").substring("Bearer ".length());
        String payload = new String(java.util.Base64.getUrlDecoder().decode(token.split("\\.")[1]));
        assertTrue(payload.contains("\"sub\":\"" + username + "\""), payload);
        assertFalse(payload.contains(email), payload);
    }

    @Test
    void emailIsStoredInLowerCase() throws Exception {
        mvc.perform(post(REGISTER).contentType(MediaType.APPLICATION_JSON)
                        .content(body(username, "  " + email.toUpperCase() + " ", "secretPass1")))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.email").value(email));
    }

    @Test
    void passwordIsStoredOnlyAsABcryptHash() throws Exception {
        registerOk();
        String hash = jdbc.queryForObject("SELECT password_hash FROM app_user WHERE username = ?", String.class, username);
        assertTrue(hash.startsWith("{bcrypt}$2"), hash);
        assertFalse(hash.contains("secretPass1"));
    }

    @Test
    void aRoleInTheBodyIsIgnored() throws Exception {
        mvc.perform(post(REGISTER).contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"" + username + "\",\"email\":\"" + email
                                + "\",\"password\":\"secretPass1\",\"role\":\"SENIOR\"}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.role").value("JUNIOR"));
        assertEquals(AccountRole.JUNIOR, users.findByUsername(username).orElseThrow().getRole());
    }

    @Test
    void aRegisteredJuniorCannotApprove() throws Exception {
        registerOk();
        mvc.perform(post("/api/v1/recipes/" + UUID.randomUUID() + "/approve")
                        .header("Authorization", bearer(mvc, username, "secretPass1")))
                .andExpect(status().isForbidden())
                .andExpect(jsonPath("$.code").value("FORBIDDEN"));
    }

    @Test
    void takenUsernameOrEmailIs409AndKeepsOneRow() throws Exception {
        registerOk();

        mvc.perform(post(REGISTER).contentType(MediaType.APPLICATION_JSON)
                        .content(body(username, "other-" + email, "otherPass22")))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.code").value("DUPLICATE"))
                .andExpect(jsonPath("$.message").value("username already taken"));
        mvc.perform(post(REGISTER).contentType(MediaType.APPLICATION_JSON)
                        .content(body(username + "x", email.toUpperCase(), "otherPass22")))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.message").value("email already registered"));
        assertEquals(1, rows());
    }

    @Test
    void devAccountsAreAlreadyTaken() throws Exception {
        mvc.perform(post(REGISTER).contentType(MediaType.APPLICATION_JSON)
                        .content(body("senior", email, "hijackPass1")))
                .andExpect(status().isConflict());
        mvc.perform(post(REGISTER).contentType(MediaType.APPLICATION_JSON)
                        .content(body(username, "Senior@Recipe.app", "hijackPass1")))
                .andExpect(status().isConflict());
        assertEquals(AccountRole.SENIOR, users.findByUsername("senior").orElseThrow().getRole());
    }

    @Test
    void invalidInputIs400AndStoresNothing() throws Exception {
        mvc.perform(post(REGISTER).contentType(MediaType.APPLICATION_JSON).content(body(username, email, "short")))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.code").value("VALIDATION"))
                .andExpect(jsonPath("$.message").value(containsString("password")));
        mvc.perform(post(REGISTER).contentType(MediaType.APPLICATION_JSON).content(body(username, "not-an-email", "secretPass1")))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("email must be a valid email address"));
        mvc.perform(post(REGISTER).contentType(MediaType.APPLICATION_JSON).content(body("bad name!", email, "secretPass1")))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value(containsString("username")));
        mvc.perform(post(REGISTER).contentType(MediaType.APPLICATION_JSON).content(body("", email, "secretPass1")))
                .andExpect(status().isBadRequest());
        assertEquals(0, rows());
    }
}
