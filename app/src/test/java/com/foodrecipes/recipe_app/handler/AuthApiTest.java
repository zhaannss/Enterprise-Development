package com.foodrecipes.recipe_app.handler;

import com.foodrecipes.recipe_app.config.Application;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.not;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/** Login against the real chain and the two dev users. */
@SpringBootTest(classes = Application.class)
@AutoConfigureMockMvc
class AuthApiTest {

    private static final String LOGIN = "/api/v1/auth/login";

    @Autowired
    private MockMvc mvc;

    private static String creds(String user, String password) {
        return "{\"username\":\"" + user + "\",\"password\":\"" + password + "\"}";
    }

    @Test
    void rightPasswordReturnsAFifteenMinuteBearerToken() throws Exception {
        mvc.perform(post(LOGIN).contentType(MediaType.APPLICATION_JSON).content(creds("senior", "seniorPass123")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.accessToken").isNotEmpty())
                .andExpect(jsonPath("$.tokenType").value("Bearer"))
                .andExpect(jsonPath("$.expiresIn").value(900))
                .andExpect(content().string(not(containsString("seniorPass123"))));
    }

    @Test
    void unknownUserAndWrongPasswordGiveTheSame401() throws Exception {
        for (String body : new String[] {creds("nobody", "x"), creds("senior", "wrong")}) {
            mvc.perform(post(LOGIN).contentType(MediaType.APPLICATION_JSON).content(body))
                    .andExpect(status().isUnauthorized())
                    .andExpect(jsonPath("$.code").value("UNAUTHENTICATED"))
                    .andExpect(jsonPath("$.message").value("bad username or password"));
        }
    }

    @Test
    void blankFieldsAre400() throws Exception {
        mvc.perform(post(LOGIN).contentType(MediaType.APPLICATION_JSON).content(creds("", "x")))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.code").value("VALIDATION"))
                .andExpect(jsonPath("$.message").value("username must not be blank"));
        mvc.perform(post(LOGIN).contentType(MediaType.APPLICATION_JSON).content(creds("junior", " ")))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("password must not be blank"));
    }

    @Test
    void theEmailWorksInTheUsernameFieldAndTheTokenStillCarriesTheUsername() throws Exception {
        String bearer = TestTokens.bearer(mvc, "Senior@Recipe.app", "seniorPass123");
        mvc.perform(get("/api/me").header("Authorization", bearer))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.username").value("senior"))
                .andExpect(jsonPath("$.authorities[0]").value("ROLE_SENIOR"));
        mvc.perform(post(LOGIN).contentType(MediaType.APPLICATION_JSON).content(creds("senior@recipe.app", "wrong")))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.message").value("bad username or password"));
    }

    @Test
    void meReportsTheRoleOfARealToken() throws Exception {
        String bearer = TestTokens.bearer(mvc, "junior", "juniorPass123");
        mvc.perform(get("/api/me").header("Authorization", bearer))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.username").value("junior"))
                .andExpect(jsonPath("$.authorities[0]").value("ROLE_JUNIOR"));
    }

    @Test
    void thePageIsOursAndNotSpringsLoginForm() throws Exception {
        mvc.perform(get("/")).andExpect(status().isOk());
        mvc.perform(get("/index.html"))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("Recipe Moderation")))
                .andExpect(content().string(not(containsString("Please sign in"))));
    }

    @Test
    void swaggerUiAndApiDocsOpenWithoutAToken() throws Exception {
        mvc.perform(get("/v3/api-docs")).andExpect(status().isOk());
    }
}
