package com.foodrecipes.recipe_app.handler;

import com.foodrecipes.recipe_app.config.Application;
import com.foodrecipes.recipe_app.config.RecipeRegistrationService;
import com.foodrecipes.recipe_app.config.RecipeService;
import com.foodrecipes.recipe_app.config.SecurityConfig;
import com.foodrecipes.recipe_app.domain.IllegalTransition;
import com.foodrecipes.recipe_app.domain.Recipe;
import com.foodrecipes.recipe_app.domain.RecipeId;
import com.foodrecipes.recipe_app.domain.RecipeStatus;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.security.oauth2.jwt.BadJwtException;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.test.context.ContextConfiguration;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.web.context.WebApplicationContext;

import static com.foodrecipes.recipe_app.handler.TestTokens.as;
import static com.foodrecipes.recipe_app.handler.TestTokens.junior;
import static com.foodrecipes.recipe_app.handler.TestTokens.secured;
import static com.foodrecipes.recipe_app.handler.TestTokens.senior;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/** Locks the README rules table: 401 without a token, 403 for the junior role on the locked verb, success for senior. */
@WebMvcTest({RecipeController.class, MeController.class})
@ContextConfiguration(classes = Application.class)
@Import(SecurityConfig.class)
class RecipeSecurityTest {

    private static final String RECIPES = "/api/v1/recipes";
    private static final RecipeId ID = RecipeId.newId();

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
    void withTheSecurityChain() {
        mvc = secured(context);
    }

    @Test
    void readWithoutATokenIs401AndTheServiceIsNotCalled() throws Exception {
        mvc.perform(get(RECIPES + "/" + ID.value()))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.code").value("UNAUTHENTICATED"))
                .andExpect(jsonPath("$.message").value("valid token required"))
                .andExpect(jsonPath("$.correlationId").isNotEmpty());
        verifyNoInteractions(registration, lifecycle);
    }

    @Test
    void createWithoutATokenIs401NotCreated() throws Exception {
        mvc.perform(post(RECIPES).contentType(MediaType.APPLICATION_JSON)
                        .content("{\"businessKey\":\"RC-1\",\"title\":\"Pancakes\"}"))
                .andExpect(status().isUnauthorized());
        verifyNoInteractions(registration);
    }

    @Test
    void correlationIdIsEchoedOnA401() throws Exception {
        mvc.perform(get(RECIPES + "/" + ID.value()).header("X-Correlation-Id", "abc-123"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.correlationId").value("abc-123"));
    }

    @Test
    void aBadTokenIs401() throws Exception {
        when(jwtDecoder.decode("garbage")).thenThrow(new BadJwtException("bad"));
        mvc.perform(get(RECIPES + "/" + ID.value()).header("Authorization", "Bearer garbage"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.code").value("UNAUTHENTICATED"))
                .andExpect(jsonPath("$.message").value("valid token required"));
        verifyNoInteractions(registration);
    }

    @Test
    void juniorOnTheLockedVerbIs403AndTheServiceIsNotCalled() throws Exception {
        mvc.perform(post(RECIPES + "/" + ID.value() + "/approve").with(junior()))
                .andExpect(status().isForbidden())
                .andExpect(jsonPath("$.code").value("FORBIDDEN"))
                .andExpect(jsonPath("$.message").value("not allowed for your role"))
                .andExpect(jsonPath("$.correlationId").isNotEmpty());
        verifyNoInteractions(lifecycle);
    }

    @Test
    void seniorOnTheLockedVerbSucceedsAndTheActorIsTheTokenName() throws Exception {
        when(lifecycle.approve(eq(ID), eq("olga")))
                .thenReturn(new Recipe(ID, "RC-1", RecipeStatus.PUBLISHED, "Pancakes"));
        // a role or actor typed into the JSON is ignored
        mvc.perform(post(RECIPES + "/" + ID.value() + "/approve").with(senior())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"actor\":\"mallory\",\"role\":\"SENIOR\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("PUBLISHED"));
        verify(lifecycle).approve(ID, "olga");
    }

    @Test
    void seniorWhenThePolicyForbidsTheMoveIs409() throws Exception {
        when(lifecycle.approve(any(), any())).thenThrow(new IllegalTransition("Transition from DRAFT to PUBLISHED is forbidden."));
        mvc.perform(post(RECIPES + "/" + ID.value() + "/approve").with(senior()))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.code").value("ILLEGAL_TRANSITION"));
    }

    @Test
    void juniorMayCreateAndRead() throws Exception {
        when(registration.register(any(), any(), any())).thenAnswer(call ->
                new Recipe(call.getArgument(0), call.getArgument(1), RecipeStatus.DRAFT, call.getArgument(2)));
        mvc.perform(post(RECIPES).with(junior()).contentType(MediaType.APPLICATION_JSON)
                        .content("{\"businessKey\":\"RC-1\",\"title\":\"Pancakes\"}"))
                .andExpect(status().isCreated());
        when(registration.find(ID)).thenReturn(new Recipe(ID, "RC-1", RecipeStatus.DRAFT, "Pancakes"));
        mvc.perform(get(RECIPES + "/" + ID.value()).with(junior())).andExpect(status().isOk());
    }

    @Test
    void meReturnsTheNameAndAuthoritiesOfTheToken() throws Exception {
        mvc.perform(get("/api/me").with(as("olga", "ROLE_SENIOR")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.username").value("olga"))
                .andExpect(jsonPath("$.authorities[0]").value("ROLE_SENIOR"));
    }

    @Test
    void meWithoutATokenIs401() throws Exception {
        mvc.perform(get("/api/me")).andExpect(status().isUnauthorized());
    }

    @Test
    void anythingElseIs401WithoutATokenAnd403With() throws Exception {
        mvc.perform(get("/api/unknown")).andExpect(status().isUnauthorized());
        mvc.perform(get("/api/unknown").with(senior()))
                .andExpect(status().isForbidden())
                .andExpect(jsonPath("$.code").value("FORBIDDEN"));
    }
}
