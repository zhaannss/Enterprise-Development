package com.foodrecipes.recipe_app.handler;

import com.foodrecipes.recipe_app.config.Application;
import com.foodrecipes.recipe_app.config.RecipeRegistrationService;
import com.foodrecipes.recipe_app.config.RecipeService;
import com.foodrecipes.recipe_app.config.SecurityConfig;
import com.jayway.jsonpath.JsonPath;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockHttpServletResponse;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.test.context.ContextConfiguration;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.web.context.WebApplicationContext;

import java.util.UUID;

import static com.foodrecipes.recipe_app.handler.TestTokens.junior;
import static com.foodrecipes.recipe_app.handler.TestTokens.secured;
import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/** One id per request: response header, error body (400, 401, 403) and, elsewhere, the log line and the outbound POST. */
@WebMvcTest({RecipeController.class, MeController.class})
@ContextConfiguration(classes = Application.class)
@Import(SecurityConfig.class)
class CorrelationApiTest {

    private static final String RECIPES = "/api/v1/recipes";
    private static final String BLANK_TITLE = "{\"businessKey\":\"RC-1\",\"title\":\"\"}";

    @Autowired
    private WebApplicationContext context;

    private MockMvc mvc;

    @MockitoBean
    private RecipeRegistrationService registration;

    @MockitoBean
    private RecipeService lifecycle;

    @MockitoBean
    private JwtDecoder jwtDecoder;

    @BeforeEach
    void withTheRealChain() {
        mvc = secured(context);
    }

    private MockHttpServletResponse badCreate(String header) throws Exception {
        var request = post(RECIPES).with(junior()).contentType(MediaType.APPLICATION_JSON).content(BLANK_TITLE);
        if (header != null) {
            request = request.header("X-Correlation-Id", header);
        }
        return mvc.perform(request).andExpect(status().isBadRequest()).andReturn().getResponse();
    }

    private static String bodyId(MockHttpServletResponse response) throws Exception {
        return JsonPath.read(response.getContentAsString(), "$.correlationId");
    }

    @Test
    void aCleanHeaderIsEchoedAndUsedInTheBody() throws Exception {
        MockHttpServletResponse response = badCreate("recipe-4421");
        assertEquals("recipe-4421", response.getHeader("X-Correlation-Id"));
        assertEquals("recipe-4421", bodyId(response));
    }

    @Test
    void noHeaderGivesOneUuidInTheHeaderAndTheBody() throws Exception {
        MockHttpServletResponse response = badCreate(null);
        String id = response.getHeader("X-Correlation-Id");
        assertDoesNotThrow(() -> UUID.fromString(id));
        assertEquals(id, bodyId(response));
    }

    @Test
    void aHeaderOf65CharactersIsReplacedAndStillMatches() throws Exception {
        String tooLong = "x".repeat(65);
        MockHttpServletResponse response = badCreate(tooLong);
        String id = response.getHeader("X-Correlation-Id");
        assertNotEquals(tooLong, id);
        assertEquals(id, bodyId(response));
    }

    @Test
    void the401CarriesTheIdTheFilterChose() throws Exception {
        MockHttpServletResponse withHeader = mvc.perform(get(RECIPES + "/" + UUID.randomUUID())
                        .header("X-Correlation-Id", "recipe-4421"))
                .andExpect(status().isUnauthorized()).andReturn().getResponse();
        assertEquals("recipe-4421", withHeader.getHeader("X-Correlation-Id"));
        assertEquals("recipe-4421", bodyId(withHeader));

        MockHttpServletResponse without = mvc.perform(get(RECIPES + "/" + UUID.randomUUID()))
                .andExpect(status().isUnauthorized()).andReturn().getResponse();
        assertEquals(without.getHeader("X-Correlation-Id"), bodyId(without));
    }

    @Test
    void the403CarriesTheIdTheFilterChose() throws Exception {
        MockHttpServletResponse response = mvc.perform(post(RECIPES + "/" + UUID.randomUUID() + "/approve")
                        .with(junior()).header("X-Correlation-Id", "recipe-4421"))
                .andExpect(status().isForbidden()).andReturn().getResponse();
        assertEquals("recipe-4421", response.getHeader("X-Correlation-Id"));
        assertEquals("recipe-4421", bodyId(response));
    }
}
