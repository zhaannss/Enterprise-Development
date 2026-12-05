package com.foodrecipes.recipe_app.handler;

import com.foodrecipes.recipe_app.config.Application;
import com.foodrecipes.recipe_app.domain.DownstreamRejected;
import com.foodrecipes.recipe_app.domain.DownstreamUnavailable;
import com.foodrecipes.recipe_app.domain.RecipeId;
import com.foodrecipes.recipe_app.domain.RecipeNotifier;
import com.foodrecipes.recipe_app.domain.RecipeStatus;
import com.foodrecipes.recipe_app.persistence.RecipeEntity;
import com.foodrecipes.recipe_app.persistence.RecipeRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.UUID;

import static com.foodrecipes.recipe_app.handler.TestTokens.bearer;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * Locks the README column end to end with a real database: publish notifies downstream AFTER the row commits.
 * Timeout, 429/5xx and 4xx from downstream keep PUBLISHED and the 200. A second approve does not call again.
 */
@SpringBootTest(classes = Application.class)
@AutoConfigureMockMvc
class ApproveDownstreamApiTest {

    @Autowired
    private MockMvc mvc;

    @Autowired
    private RecipeRepository recipes;

    @MockitoBean
    private RecipeNotifier notifier;

    private String senior;

    @BeforeEach
    void emptyTableAndLogIn() throws Exception {
        recipes.deleteAllInBatch();
        senior = bearer(mvc, "senior@recipe.app", "seniorPass123");
    }

    private RecipeId inModeration() {
        RecipeId id = RecipeId.newId();
        recipes.saveAndFlush(new RecipeEntity(id, "RC-" + id.value().substring(0, 8), RecipeStatus.MODERATION, "Plov"));
        return id;
    }

    private RecipeStatus stored(RecipeId id) {
        return recipes.findById(UUID.fromString(id.value())).map(RecipeEntity::getStatus).orElseThrow();
    }

    @Test
    void approveNotifiesOnceAndAnswers200() throws Exception {
        RecipeId id = inModeration();

        mvc.perform(post("/api/v1/recipes/" + id.value() + "/approve").header("Authorization", senior)
                        .header("X-Correlation-Id", "recipe-4421"))
                .andExpect(status().isOk())
                .andExpect(header().string("X-Correlation-Id", "recipe-4421"))
                .andExpect(jsonPath("$.status").value("PUBLISHED"));

        verify(notifier, times(1)).published(id);
        assertEquals(RecipeStatus.PUBLISHED, stored(id));
    }

    @Test
    void aTimeoutFromDownstreamStillAnswers200AndTheRowIsPublished() throws Exception {
        RecipeId id = inModeration();
        doThrow(new DownstreamUnavailable("downstream did not answer")).when(notifier).published(any());

        mvc.perform(post("/api/v1/recipes/" + id.value() + "/approve").header("Authorization", senior))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("PUBLISHED"));

        assertEquals(RecipeStatus.PUBLISHED, stored(id));
    }

    @Test
    void aBadRequestAnswerFromDownstreamStillAnswers200() throws Exception {
        RecipeId id = inModeration();
        doThrow(new DownstreamRejected("downstream 400")).when(notifier).published(any());

        mvc.perform(post("/api/v1/recipes/" + id.value() + "/approve").header("Authorization", senior))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("PUBLISHED"));

        assertEquals(RecipeStatus.PUBLISHED, stored(id));
    }

    @Test
    void aSecondApproveIs200AndDoesNotCallDownstreamAgain() throws Exception {
        RecipeId id = inModeration();
        doThrow(new DownstreamUnavailable("downstream 503")).when(notifier).published(any());

        for (int i = 0; i < 2; i++) {
            mvc.perform(post("/api/v1/recipes/" + id.value() + "/approve").header("Authorization", senior))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.status").value("PUBLISHED"));
        }

        verify(notifier, times(1)).published(id);
    }
}
