package com.foodrecipes.recipe_app.config;

import com.foodrecipes.recipe_app.domain.RecipeId;
import com.foodrecipes.recipe_app.domain.RecipeNotifier;
import com.foodrecipes.recipe_app.domain.RecipePolicy;
import com.foodrecipes.recipe_app.domain.RecipeStatus;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class RecipeServiceTest {

    private final RecipeNotifier notifier = mock(RecipeNotifier.class);
    private final RecipeService service =
            new RecipeService(new RecipeRulesConfig().recipeRules(new RecipePolicy()), notifier);
    private final RecipeId id = RecipeId.newId();

    @Test
    void publishingNotifiesTheOutboundPort() {
        assertEquals(RecipeStatus.PUBLISHED,
                service.move(id, RecipeStatus.MODERATION, RecipeStatus.PUBLISHED));
        verify(notifier).published(id);
    }

    @Test
    void submittingForModerationDoesNotNotify() {
        service.move(id, RecipeStatus.DRAFT, RecipeStatus.MODERATION);
        verifyNoInteractions(notifier);
    }

    @Test
    void forbiddenMoveNeverReachesThePort() {
        assertThrows(IllegalStateException.class,
                () -> service.move(id, RecipeStatus.REJECTED, RecipeStatus.PUBLISHED));
        verifyNoInteractions(notifier);
    }
}
