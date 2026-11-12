package com.foodrecipes.recipe_app.handler;

import com.foodrecipes.recipe_app.config.Application;
import com.foodrecipes.recipe_app.persistence.RecipeRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.junit.jupiter.api.Assertions.assertEquals;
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

    @BeforeEach
    void emptyTable() {
        recipes.deleteAllInBatch();
    }

    @Test
    void createThenReadByTheLocation() throws Exception {
        String location = mvc.perform(post("/api/v1/recipes").contentType(MediaType.APPLICATION_JSON).content(PANCAKES))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getHeader("Location");

        mvc.perform(get(location))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.businessKey").value("RC-1042"))
                .andExpect(jsonPath("$.status").value("DRAFT"));
    }

    @Test
    void secondPostOfTheSameKeyIs409AndKeepsOneRow() throws Exception {
        mvc.perform(post("/api/v1/recipes").contentType(MediaType.APPLICATION_JSON).content(PANCAKES))
                .andExpect(status().isCreated());
        mvc.perform(post("/api/v1/recipes").contentType(MediaType.APPLICATION_JSON).content(PANCAKES))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.code").value("DUPLICATE"));

        assertEquals(1, recipes.countByBusinessKey("RC-1042"));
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
                .andExpect(jsonPath("$.components.schemas.RecipeEntity").doesNotExist());
    }
}
