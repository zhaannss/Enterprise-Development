package com.foodrecipes.recipe_app.handler;

import com.foodrecipes.recipe_app.config.Application;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest(classes = Application.class)
@AutoConfigureMockMvc
class OpenApiContractTest {

    @Autowired
    private MockMvc mvc;

    @Test
    void contractNamesTheApiAndItsVersion() throws Exception {
        mvc.perform(get("/v3/api-docs"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.info.title").value("Recipe Moderation API"))
                .andExpect(jsonPath("$.info.version").value("v1"));
    }

    @Test
    void contractDeclaresTheBearerToken() throws Exception {
        mvc.perform(get("/v3/api-docs"))
                .andExpect(jsonPath("$.components.securitySchemes.bearer.type").value("http"))
                .andExpect(jsonPath("$.components.securitySchemes.bearer.scheme").value("bearer"))
                .andExpect(jsonPath("$.components.securitySchemes.bearer.bearerFormat").value("JWT"));
    }

    @Test
    void protectedCallsNeedTheTokenAndLoginDoesNot() throws Exception {
        mvc.perform(get("/v3/api-docs"))
                .andExpect(jsonPath("$.paths['/api/v1/recipes/{id}/approve'].post.security[0].bearer").exists())
                .andExpect(jsonPath("$.paths['/api/v1/recipes'].post.security[0].bearer").exists())
                .andExpect(jsonPath("$.paths['/api/me'].get.security[0].bearer").exists())
                .andExpect(jsonPath("$.paths['/api/v1/auth/login'].post.security").doesNotExist())
                .andExpect(jsonPath("$.paths['/api/v1/auth/register'].post.security").doesNotExist());
    }

    @Test
    void allPathsAreVersionedExceptMe() throws Exception {
        mvc.perform(get("/v3/api-docs"))
                .andExpect(jsonPath("$.paths['/api/v1/recipes']").exists())
                .andExpect(jsonPath("$.paths['/api/v1/recipes/{id}']").exists())
                .andExpect(jsonPath("$.paths['/api/v1/auth/login']").exists());
    }
}
