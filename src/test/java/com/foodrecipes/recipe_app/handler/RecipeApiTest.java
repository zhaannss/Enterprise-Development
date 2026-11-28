package com.foodrecipes.recipe_app.handler;

import com.foodrecipes.recipe_app.config.Application;
import com.foodrecipes.recipe_app.config.RecipeService;
import com.foodrecipes.recipe_app.domain.RecipeId;
import com.foodrecipes.recipe_app.domain.RecipeStatus;
import com.foodrecipes.recipe_app.persistence.RecipeEntity;
import com.foodrecipes.recipe_app.persistence.RecipeRepository;
import com.jayway.jsonpath.JsonPath;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.test.context.support.TestExecutionEvent;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import java.util.UUID;

import static com.foodrecipes.recipe_app.handler.TestTokens.bearer;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest(classes = Application.class)
@AutoConfigureMockMvc
class RecipeApiTest {

    private static final String PANCAKES = "{\"businessKey\":\"RC-1042\",\"title\":\"Pancakes\"}";

    @Autowired
    private MockMvc mvc;

    @Autowired
    private RecipeRepository recipes;

    @Autowired
    private RecipeService recipeService;

    private String junior;
    private String senior;

    @BeforeEach
    void emptyTableAndLogIn() throws Exception {
        recipes.deleteAllInBatch();
        junior = bearer(mvc, "junior@recipe.app", "juniorPass123");
        senior = bearer(mvc, "senior@recipe.app", "seniorPass123");
    }

    private String createAsJunior() throws Exception {
        String json = mvc.perform(post("/api/v1/recipes").header("Authorization", junior)
                        .contentType(MediaType.APPLICATION_JSON).content(PANCAKES))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getContentAsString();
        return JsonPath.read(json, "$.id");
    }

    private RecipeStatus storedStatus(String id) {
        return recipes.findById(UUID.fromString(id)).map(RecipeEntity::getStatus).orElseThrow();
    }

    @Test
    void createThenReadByTheLocation() throws Exception {
        String location = mvc.perform(post("/api/v1/recipes").header("Authorization", junior)
                        .contentType(MediaType.APPLICATION_JSON).content(PANCAKES))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getHeader("Location");

        mvc.perform(get(location).header("Authorization", junior))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.businessKey").value("RC-1042"))
                .andExpect(jsonPath("$.status").value("DRAFT"));
    }

    @Test
    void createWithoutATokenIs401AndNothingIsStored() throws Exception {
        mvc.perform(post("/api/v1/recipes").contentType(MediaType.APPLICATION_JSON).content(PANCAKES))
                .andExpect(status().isUnauthorized());
        assertEquals(0, recipes.countByBusinessKey("RC-1042"));
    }

    @Test
    void secondPostOfTheSameKeyIs409AndKeepsOneRow() throws Exception {
        createAsJunior();
        mvc.perform(post("/api/v1/recipes").header("Authorization", junior)
                        .contentType(MediaType.APPLICATION_JSON).content(PANCAKES))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.code").value("DUPLICATE"));

        assertEquals(1, recipes.countByBusinessKey("RC-1042"));
    }

    @Test
    void juniorApproveIs403AndTheRowStays() throws Exception {
        String id = createAsJunior();
        mvc.perform(post("/api/v1/recipes/" + id + "/submit").header("Authorization", junior))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("MODERATION"));

        mvc.perform(post("/api/v1/recipes/" + id + "/approve").header("Authorization", junior))
                .andExpect(status().isForbidden())
                .andExpect(jsonPath("$.code").value("FORBIDDEN"));
        assertEquals(RecipeStatus.MODERATION, storedStatus(id));
    }

    @Test
    void seniorApproveMovesModerationToPublished() throws Exception {
        String id = createAsJunior();
        mvc.perform(post("/api/v1/recipes/" + id + "/submit").header("Authorization", junior))
                .andExpect(status().isOk());

        mvc.perform(post("/api/v1/recipes/" + id + "/approve").header("Authorization", senior))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("PUBLISHED"));
        assertEquals(RecipeStatus.PUBLISHED, storedStatus(id));
    }

    @Test
    void seniorApproveOfADraftIsADomainErrorAndTheRowStays() throws Exception {
        String id = createAsJunior();
        mvc.perform(post("/api/v1/recipes/" + id + "/approve").header("Authorization", senior))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.code").value("ILLEGAL_TRANSITION"));
        assertEquals(RecipeStatus.DRAFT, storedStatus(id));
    }

    @Test
    void approveWithoutATokenIs401() throws Exception {
        String id = createAsJunior();
        mvc.perform(post("/api/v1/recipes/" + id + "/approve")).andExpect(status().isUnauthorized());
        assertEquals(RecipeStatus.DRAFT, storedStatus(id));
    }

    @Test
    // set after @BeforeEach: its MockMvc login calls clear the SecurityContext
    @WithMockUser(roles = "JUNIOR", setupBefore = TestExecutionEvent.TEST_EXECUTION)
    void theMethodRuleAloneAlsoStopsTheJuniorRole() throws Exception {
        RecipeEntity entity = recipes.saveAndFlush(
                new RecipeEntity(RecipeId.newId(), "RC-9", RecipeStatus.MODERATION, "Plov"));
        assertThrows(AccessDeniedException.class,
                () -> recipeService.approve(new RecipeId(entity.getId().toString()), "ann"));
        assertEquals(RecipeStatus.MODERATION, storedStatus(entity.getId().toString()));
    }

    @Test
    void openApiListsTheContract() throws Exception {
        mvc.perform(get("/v3/api-docs"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.paths['/api/v1/recipes'].post.responses['201']").exists())
                .andExpect(jsonPath("$.paths['/api/v1/recipes'].post.responses['400']").exists())
                .andExpect(jsonPath("$.paths['/api/v1/recipes'].post.responses['409']").exists())
                .andExpect(jsonPath("$.paths['/api/v1/recipes/{id}'].get.responses['200']").exists())
                .andExpect(jsonPath("$.paths['/api/v1/recipes/{id}'].get.responses['404']").exists())
                .andExpect(jsonPath("$.paths['/api/v1/auth/login'].post.responses['200']").exists())
                .andExpect(jsonPath("$.paths['/api/v1/auth/login'].post.responses['400']").exists())
                .andExpect(jsonPath("$.paths['/api/v1/auth/login'].post.responses['401']").exists())
                .andExpect(jsonPath("$.paths['/api/v1/recipes/{id}/approve'].post.responses['200']").exists())
                .andExpect(jsonPath("$.paths['/api/v1/recipes/{id}/approve'].post.responses['401']").exists())
                .andExpect(jsonPath("$.paths['/api/v1/recipes/{id}/approve'].post.responses['403']").exists())
                .andExpect(jsonPath("$.paths['/api/me'].get.responses['200']").exists())
                .andExpect(jsonPath("$.paths['/api/me'].get.responses['401']").exists())
                .andExpect(jsonPath("$.components.schemas.RecipeEntity").doesNotExist());
    }
}
