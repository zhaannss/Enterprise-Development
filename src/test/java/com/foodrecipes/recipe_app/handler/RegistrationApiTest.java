package com.foodrecipes.recipe_app.handler;

import com.foodrecipes.recipe_app.config.Application;
import com.foodrecipes.recipe_app.domain.AccountRole;
import com.foodrecipes.recipe_app.persistence.UserAccountRepository;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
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

/** Registration against the real chain and PostgreSQL: the account lands in app_user and can log in by email. */
@SpringBootTest(classes = Application.class)
@AutoConfigureMockMvc
class RegistrationApiTest {

    private static final String REGISTER = "/api/v1/auth/register";
    private static final String DOMAIN = "@reg-test.example";

    @Autowired
    private MockMvc mvc;

    @Autowired
    private JdbcTemplate jdbc;

    @Autowired
    private UserAccountRepository users;

    @BeforeEach
    @AfterEach
    void removeTestAccounts() {
        jdbc.update("DELETE FROM app_user WHERE email LIKE ?", "%" + DOMAIN);
    }

    private static String body(String email, String password) {
        return "{\"email\":\"" + email + "\",\"password\":\"" + password + "\"}";
    }

    private static String newEmail() {
        return "user-" + UUID.randomUUID().toString().substring(0, 8) + DOMAIN;
    }

    private int rows(String email) {
        return jdbc.queryForObject("SELECT count(*) FROM app_user WHERE email = ?", Integer.class, email);
    }

    @Test
    void registeredUserIsStoredAndCanLogInAsJunior() throws Exception {
        String email = newEmail();

        mvc.perform(post(REGISTER).contentType(MediaType.APPLICATION_JSON).content(body(email, "secretPass1")))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.email").value(email))
                .andExpect(jsonPath("$.role").value("JUNIOR"))
                .andExpect(content().string(not(containsString("secretPass1"))));

        assertEquals(1, rows(email));
        mvc.perform(get("/api/me").header("Authorization", bearer(mvc, email, "secretPass1")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.email").value(email))
                .andExpect(jsonPath("$.authorities[0]").value("ROLE_JUNIOR"));
    }

    @Test
    void emailIsStoredInLowerCaseAndLoginIgnoresCase() throws Exception {
        String email = newEmail();
        String typed = "  " + email.toUpperCase() + " ";

        mvc.perform(post(REGISTER).contentType(MediaType.APPLICATION_JSON).content(body(typed, "secretPass1")))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.email").value(email));

        assertEquals(1, rows(email));
        bearer(mvc, email.toUpperCase(), "secretPass1");
    }

    @Test
    void passwordIsStoredOnlyAsABcryptHash() throws Exception {
        String email = newEmail();
        mvc.perform(post(REGISTER).contentType(MediaType.APPLICATION_JSON).content(body(email, "secretPass1")))
                .andExpect(status().isCreated());

        String hash = jdbc.queryForObject("SELECT password_hash FROM app_user WHERE email = ?", String.class, email);
        assertTrue(hash.startsWith("{bcrypt}$2"), hash);
        assertFalse(hash.contains("secretPass1"));
    }

    @Test
    void aRoleInTheBodyIsIgnored() throws Exception {
        String email = newEmail();
        mvc.perform(post(REGISTER).contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"" + email + "\",\"password\":\"secretPass1\",\"role\":\"SENIOR\"}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.role").value("JUNIOR"));
        assertEquals(AccountRole.JUNIOR, users.findByEmail(email).orElseThrow().getRole());
    }

    @Test
    void aRegisteredJuniorCannotApprove() throws Exception {
        String email = newEmail();
        mvc.perform(post(REGISTER).contentType(MediaType.APPLICATION_JSON).content(body(email, "secretPass1")))
                .andExpect(status().isCreated());

        mvc.perform(post("/api/v1/recipes/" + UUID.randomUUID() + "/approve")
                        .header("Authorization", bearer(mvc, email, "secretPass1")))
                .andExpect(status().isForbidden())
                .andExpect(jsonPath("$.code").value("FORBIDDEN"));
    }

    @Test
    void sameEmailTwiceIs409AndKeepsOneRow() throws Exception {
        String email = newEmail();
        mvc.perform(post(REGISTER).contentType(MediaType.APPLICATION_JSON).content(body(email, "secretPass1")))
                .andExpect(status().isCreated());

        mvc.perform(post(REGISTER).contentType(MediaType.APPLICATION_JSON).content(body(email, "otherPass22")))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.code").value("DUPLICATE"))
                .andExpect(jsonPath("$.message").value("email already registered"));
        assertEquals(1, rows(email));
    }

    @Test
    void devEmailsAreAlreadyTaken() throws Exception {
        mvc.perform(post(REGISTER).contentType(MediaType.APPLICATION_JSON)
                        .content(body("Senior@Recipe.app", "hijackPass1")))
                .andExpect(status().isConflict());
        assertEquals(AccountRole.SENIOR, users.findByEmail("senior@recipe.app").orElseThrow().getRole());
    }

    @Test
    void invalidInputIs400AndStoresNothing() throws Exception {
        String email = newEmail();
        mvc.perform(post(REGISTER).contentType(MediaType.APPLICATION_JSON).content(body(email, "short")))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.code").value("VALIDATION"))
                .andExpect(jsonPath("$.message").value(containsString("password")));
        mvc.perform(post(REGISTER).contentType(MediaType.APPLICATION_JSON).content(body("", "secretPass1")))
                .andExpect(status().isBadRequest());
        mvc.perform(post(REGISTER).contentType(MediaType.APPLICATION_JSON).content(body("not-an-email", "secretPass1")))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("email must be a valid email address"));
        assertEquals(0, rows(email));
    }

    @Test
    void registerNeedsNoToken() throws Exception {
        mvc.perform(post(REGISTER).contentType(MediaType.APPLICATION_JSON).content(body(newEmail(), "secretPass1")))
                .andExpect(status().isCreated());
    }
}
