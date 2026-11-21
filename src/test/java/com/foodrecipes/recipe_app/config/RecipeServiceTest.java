package com.foodrecipes.recipe_app.config;

import com.foodrecipes.recipe_app.domain.IllegalTransition;
import com.foodrecipes.recipe_app.domain.Recipe;
import com.foodrecipes.recipe_app.domain.RecipeId;
import com.foodrecipes.recipe_app.domain.RecipeNotFound;
import com.foodrecipes.recipe_app.domain.RecipeNotifier;
import com.foodrecipes.recipe_app.domain.RecipePolicy;
import com.foodrecipes.recipe_app.domain.RecipeStatus;
import com.foodrecipes.recipe_app.persistence.RecipeEntity;
import com.foodrecipes.recipe_app.persistence.RecipeRepository;
import org.junit.jupiter.api.Test;

import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class RecipeServiceTest {

    private final RecipeNotifier notifier = mock(RecipeNotifier.class);
    private final RecipeRepository repository = mock(RecipeRepository.class);
    private final RecipeService service = new RecipeService(
            new RecipeRulesConfig().recipeRules(new RecipePolicy()), notifier, repository);
    private final RecipeId id = RecipeId.newId();

    private RecipeEntity stored(RecipeStatus status) {
        RecipeEntity entity = new RecipeEntity(id, "RC-1042", status, "Pancakes");
        when(repository.findById(UUID.fromString(id.value()))).thenReturn(Optional.of(entity));
        return entity;
    }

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

    @Test
    void submitPersistsModeration() {
        RecipeEntity entity = stored(RecipeStatus.DRAFT);

        Recipe result = service.submit(id, "junior");

        assertEquals(RecipeStatus.MODERATION, result.status());
        assertEquals(RecipeStatus.MODERATION, entity.getStatus());
        verify(repository).saveAndFlush(entity);
        verifyNoInteractions(notifier);
    }

    @Test
    void approvePersistsPublishedAndNotifies() {
        RecipeEntity entity = stored(RecipeStatus.MODERATION);

        Recipe result = service.approve(id, "senior");

        assertEquals(RecipeStatus.PUBLISHED, result.status());
        assertEquals(RecipeStatus.PUBLISHED, entity.getStatus());
        verify(repository).saveAndFlush(entity);
        verify(notifier).published(id);
    }

    @Test
    void approveOfADraftIsAnIllegalTransitionAndTheRowStays() {
        RecipeEntity entity = stored(RecipeStatus.DRAFT);

        assertThrows(IllegalTransition.class, () -> service.approve(id, "senior"));

        assertEquals(RecipeStatus.DRAFT, entity.getStatus());
        verify(repository, never()).saveAndFlush(any());
        verifyNoInteractions(notifier);
    }

    @Test
    void unknownIdIsNotFound() {
        when(repository.findById(any())).thenReturn(Optional.empty());

        assertThrows(RecipeNotFound.class, () -> service.approve(id, "senior"));
        verify(repository, never()).saveAndFlush(any());
    }
}
