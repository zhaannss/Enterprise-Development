package com.foodrecipes.recipe_app.handler;

import com.foodrecipes.recipe_app.config.Application;
import com.foodrecipes.recipe_app.config.RecipeRegistrationService;
import com.foodrecipes.recipe_app.config.RecipeService;
import com.foodrecipes.recipe_app.config.SecurityConfig;
import com.foodrecipes.recipe_app.domain.DuplicateRecipe;
import com.foodrecipes.recipe_app.domain.Recipe;
import com.foodrecipes.recipe_app.domain.RecipeId;
import com.foodrecipes.recipe_app.domain.RecipeNotFound;
import com.foodrecipes.recipe_app.domain.RecipeStatus;
import com.jayway.jsonpath.JsonPath;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockHttpServletResponse;
import org.springframework.context.annotation.Import;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.test.context.ContextConfiguration;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.web.context.WebApplicationContext;

import static org.hamcrest.MatcherAssert.assertThat;
import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.endsWith;
import static org.hamcrest.Matchers.not;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.argThat;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;
import static com.foodrecipes.recipe_app.handler.TestTokens.junior;
import static com.foodrecipes.recipe_app.handler.TestTokens.secured;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(RecipeController.class)
@ContextConfiguration(classes = Application.class)
@Import(SecurityConfig.class)
class RecipeControllerTest {

    private static final String RECIPES = "/api/v1/recipes";

    @Autowired
    private WebApplicationContext context;

    private MockMvc mvc;

    @MockitoBean
    private RecipeRegistrationService service;

    @MockitoBean
    private RecipeService lifecycle;

    @MockitoBean
    private JwtDecoder jwtDecoder;

    @BeforeEach
    void withTheSecurityChain() {
        mvc = secured(context);
    }

    private static String body(String businessKey, String title) {
        return "{\"businessKey\":\"" + businessKey + "\",\"title\":\"" + title + "\"}";
    }

    private void serviceRegistersAsDraft() {
        when(service.<RecipeDetailsResponse>createFor(any(), any(), any())).thenAnswer(RecipeViews::createdAsDraft);
    }

    @Test
    void validBodyIs201WithLocationEndingInTheId() throws Exception {
        serviceRegistersAsDraft();

        MockHttpServletResponse response = mvc.perform(post(RECIPES).with(junior())
                        .contentType(MediaType.APPLICATION_JSON).content(body("RC-1042", "Pancakes")))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.businessKey").value("RC-1042"))
                .andExpect(jsonPath("$.status").value("DRAFT"))
                .andExpect(jsonPath("$.title").value("Pancakes"))
                .andReturn().getResponse();

        String id = JsonPath.read(response.getContentAsString(), "$.id");
        assertThat(response.getHeader("Location"), endsWith(RECIPES + "/" + id));
        verify(service).createFor(eq("ann"), argThat(r -> r.businessKey().equals("RC-1042") && r.title().equals("Pancakes")), any());
    }

    @Test
    void titleOf120CharactersIsAccepted() throws Exception {
        serviceRegistersAsDraft();
        mvc.perform(post(RECIPES).with(junior()).contentType(MediaType.APPLICATION_JSON).content(body("RC-1", "a".repeat(120))))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.title").value("a".repeat(120)));
    }

    @Test
    void blankTitleIs400AndTheServiceIsNotCalled() throws Exception {
        mvc.perform(post(RECIPES).with(junior()).contentType(MediaType.APPLICATION_JSON).content(body("RC-1042", "")))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.code").value("VALIDATION"))
                .andExpect(jsonPath("$.message").value("title must not be blank"));
        verifyNoInteractions(service);
    }

    @Test
    void titleOfOnlySpacesIs400() throws Exception {
        mvc.perform(post(RECIPES).with(junior()).contentType(MediaType.APPLICATION_JSON).content(body("RC-1042", "   ")))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("title must not be blank"));
        verifyNoInteractions(service);
    }

    @Test
    void blankBusinessKeyIs400() throws Exception {
        mvc.perform(post(RECIPES).with(junior()).contentType(MediaType.APPLICATION_JSON).content(body("", "Pancakes")))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("business key must not be blank"));
        verifyNoInteractions(service);
    }

    @Test
    void titleOf121CharactersIs400() throws Exception {
        mvc.perform(post(RECIPES).with(junior()).contentType(MediaType.APPLICATION_JSON).content(body("RC-1", "a".repeat(121))))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.code").value("VALIDATION"))
                .andExpect(jsonPath("$.message").value("title size must be between 0 and 120"));
        verifyNoInteractions(service);
    }

    @Test
    void bodyThatIsNotJsonIs400() throws Exception {
        mvc.perform(post(RECIPES).with(junior()).contentType(MediaType.APPLICATION_JSON).content("not json"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("body must be JSON"));
    }

    @Test
    void wrongContentTypeIs415() throws Exception {
        mvc.perform(post(RECIPES).with(junior()).contentType(MediaType.TEXT_PLAIN).content("Pancakes"))
                .andExpect(status().isUnsupportedMediaType())
                .andExpect(jsonPath("$.code").value("UNSUPPORTED"));
    }

    @Test
    void duplicateBusinessKeyIs409() throws Exception {
        when(service.createFor(any(), any(), any())).thenThrow(new DuplicateRecipe("RC-1042"));
        mvc.perform(post(RECIPES).with(junior()).contentType(MediaType.APPLICATION_JSON).content(body("RC-1042", "Pancakes")))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.code").value("DUPLICATE"));
    }

    @Test
    void existingIdIs200() throws Exception {
        RecipeId id = RecipeId.newId();
        when(service.<RecipeDetailsResponse>view(eq(id), any())).thenReturn(RecipeViews.details(id, "RC-7", RecipeStatus.DRAFT, "Manti"));
        mvc.perform(get(RECIPES + "/" + id.value()).with(junior()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(id.value()))
                .andExpect(jsonPath("$.businessKey").value("RC-7"));
    }

    @Test
    void missingIdIs404() throws Exception {
        RecipeId id = RecipeId.newId();
        when(service.view(eq(id), any())).thenThrow(new RecipeNotFound(id));
        mvc.perform(get(RECIPES + "/" + id.value()).with(junior()))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.code").value("NOT_FOUND"));
    }

    @Test
    void businessKeyInThePathIs400() throws Exception {
        mvc.perform(get(RECIPES + "/RC-1042").with(junior()))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.code").value("VALIDATION"))
                .andExpect(jsonPath("$.message").value("id must be a UUID"));
        verifyNoInteractions(service);
    }

    @Test
    void correlationIdFromTheCallerIsEchoed() throws Exception {
        mvc.perform(post(RECIPES).with(junior()).header("X-Correlation-Id", "abc-123")
                        .contentType(MediaType.APPLICATION_JSON).content(body("RC-1042", "")))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.correlationId").value("abc-123"));
    }

    @Test
    void missingCorrelationIdIsMinted() throws Exception {
        mvc.perform(get(RECIPES + "/RC-1042").with(junior()))
                .andExpect(jsonPath("$.correlationId").isNotEmpty());
    }

    @Test
    void unexpectedErrorIs500WithoutLeakingDetails() throws Exception {
        when(service.view(any(), any())).thenThrow(new IllegalStateException("secret table detail"));
        mvc.perform(get(RECIPES + "/" + RecipeId.newId().value()).with(junior()))
                .andExpect(status().isInternalServerError())
                .andExpect(jsonPath("$.code").value("INTERNAL"))
                .andExpect(jsonPath("$.message").value("unexpected error"))
                .andExpect(content().string(not(containsString("secret"))))
                .andExpect(content().string(not(containsString("Exception"))));
    }
}
