package com.foodrecipes.recipe_app.config;

import ch.qos.logback.classic.Logger;
import ch.qos.logback.classic.spi.ILoggingEvent;
import ch.qos.logback.core.read.ListAppender;
import com.foodrecipes.recipe_app.domain.DownstreamRejected;
import com.foodrecipes.recipe_app.domain.DownstreamUnavailable;
import com.foodrecipes.recipe_app.domain.IllegalTransition;
import com.foodrecipes.recipe_app.domain.Recipe;
import com.foodrecipes.recipe_app.domain.RecipeId;
import com.foodrecipes.recipe_app.domain.RecipeNotFound;
import com.foodrecipes.recipe_app.domain.RecipeNotifier;
import com.foodrecipes.recipe_app.domain.RecipePolicy;
import com.foodrecipes.recipe_app.domain.RecipeStatus;
import com.foodrecipes.recipe_app.persistence.RecipeEntity;
import com.foodrecipes.recipe_app.persistence.RecipeRepository;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.slf4j.LoggerFactory;
import org.slf4j.MDC;
import org.springframework.transaction.TransactionStatus;
import org.springframework.transaction.support.TransactionCallback;
import org.springframework.transaction.support.TransactionOperations;

import java.util.Optional;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicBoolean;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

/** The README column: publishing is a side effect after commit. Downstream failure never undoes or fails it. */
class RecipeServiceTest {

    private final RecipeNotifier notifier = mock(RecipeNotifier.class);
    private final RecipeRepository repository = mock(RecipeRepository.class);
    private final RecipeService service = new RecipeService(
            new RecipeRulesConfig().recipeRules(new RecipePolicy()), notifier, repository,
            TransactionOperations.withoutTransaction());
    private final RecipeId id = RecipeId.newId();

    @AfterEach
    void clearMdc() {
        MDC.clear();
    }

    private RecipeEntity stored(RecipeStatus status) {
        RecipeEntity entity = new RecipeEntity(id, "RC-1042", status, "Pancakes");
        when(repository.findById(UUID.fromString(id.value()))).thenReturn(Optional.of(entity));
        return entity;
    }

    @Test
    void submitPersistsModerationAndDoesNotNotify() {
        RecipeEntity entity = stored(RecipeStatus.DRAFT);

        Recipe result = service.submit(id, "junior");

        assertEquals(RecipeStatus.MODERATION, result.status());
        assertEquals(RecipeStatus.MODERATION, entity.getStatus());
        verify(repository).saveAndFlush(entity);
        verifyNoInteractions(notifier);
    }

    @Test
    void approvePersistsPublishedAndNotifiesOnce() {
        RecipeEntity entity = stored(RecipeStatus.MODERATION);

        Recipe result = service.approve(id, "senior");

        assertEquals(RecipeStatus.PUBLISHED, result.status());
        assertEquals(RecipeStatus.PUBLISHED, entity.getStatus());
        verify(repository).saveAndFlush(entity);
        verify(notifier, times(1)).published(id);
    }

    @Test
    void theNotifierIsCalledAfterTheTransactionHasEnded() {
        AtomicBoolean insideTransaction = new AtomicBoolean();
        AtomicBoolean calledInside = new AtomicBoolean();
        AtomicBoolean calledAtAll = new AtomicBoolean();
        TransactionOperations fake = new TransactionOperations() {
            @Override
            public <T> T execute(TransactionCallback<T> action) {
                insideTransaction.set(true);
                try {
                    return action.doInTransaction(mock(TransactionStatus.class));
                } finally {
                    insideTransaction.set(false);
                }
            }
        };
        doAnswer(call -> {
            calledAtAll.set(true);
            calledInside.set(insideTransaction.get());
            return null;
        }).when(notifier).published(id);
        stored(RecipeStatus.MODERATION);

        new RecipeService(new RecipeRulesConfig().recipeRules(new RecipePolicy()), notifier, repository, fake)
                .approve(id, "senior");

        assertTrue(calledAtAll.get());
        assertFalse(calledInside.get(), "downstream must not be called while the row is still uncommitted");
    }

    @Test
    void aTimeoutKeepsPublishedAndReturnsTheSuccess() {
        RecipeEntity entity = stored(RecipeStatus.MODERATION);
        doThrow(new DownstreamUnavailable("downstream did not answer")).when(notifier).published(id);

        Recipe result = service.approve(id, "senior");

        assertEquals(RecipeStatus.PUBLISHED, result.status());
        assertEquals(RecipeStatus.PUBLISHED, entity.getStatus());
        verify(repository).saveAndFlush(entity);
    }

    @Test
    void aRejectionFromDownstreamAlsoKeepsPublished() {
        RecipeEntity entity = stored(RecipeStatus.MODERATION);
        doThrow(new DownstreamRejected("downstream 400")).when(notifier).published(id);

        Recipe result = service.approve(id, "senior");

        assertEquals(RecipeStatus.PUBLISHED, result.status());
        assertEquals(RecipeStatus.PUBLISHED, entity.getStatus());
    }

    @Test
    void aSecondApproveReturnsTheRowAndDoesNotCallDownstreamAgain() {
        RecipeEntity entity = stored(RecipeStatus.MODERATION);

        service.approve(id, "senior");
        Recipe again = service.approve(id, "senior");

        assertEquals(RecipeStatus.PUBLISHED, again.status());
        verify(notifier, times(1)).published(id);
        verify(repository, times(1)).saveAndFlush(entity);
    }

    @Test
    void aSecondApproveAfterAFailedNotificationDoesNotRetryDownstream() {
        stored(RecipeStatus.MODERATION);
        doThrow(new DownstreamUnavailable("downstream 503")).when(notifier).published(id);

        service.approve(id, "senior");
        service.approve(id, "senior");

        verify(notifier, times(1)).published(id);
    }

    @Test
    void aSecondSubmitIsAlsoASafeRetry() {
        RecipeEntity entity = stored(RecipeStatus.MODERATION);

        Recipe result = service.submit(id, "junior");

        assertEquals(RecipeStatus.MODERATION, result.status());
        verify(repository, never()).saveAndFlush(entity);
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
    void aRejectedRecipeCannotBePublished() {
        RecipeEntity entity = stored(RecipeStatus.REJECTED);

        assertThrows(IllegalTransition.class, () -> service.approve(id, "senior"));

        assertEquals(RecipeStatus.REJECTED, entity.getStatus());
        verifyNoInteractions(notifier);
    }

    @Test
    void unknownIdIsNotFound() {
        when(repository.findById(any())).thenReturn(Optional.empty());

        assertThrows(RecipeNotFound.class, () -> service.approve(id, "senior"));
        verify(repository, never()).saveAndFlush(any());
        verifyNoInteractions(notifier);
    }

    @Test
    void theFailureLineCarriesTheCorrelationIdAndNoTitleOrToken() {
        Logger logger = (Logger) LoggerFactory.getLogger(RecipeService.class);
        ListAppender<ILoggingEvent> appender = new ListAppender<>();
        appender.start();
        logger.addAppender(appender);
        try {
            stored(RecipeStatus.MODERATION);
            doThrow(new DownstreamUnavailable("downstream 503")).when(notifier).published(id);
            MDC.put("correlationId", "recipe-4421");

            service.approve(id, "senior");

            ILoggingEvent failure = appender.list.stream()
                    .filter(e -> e.getFormattedMessage().contains("notifier failed"))
                    .findFirst().orElseThrow();
            assertEquals("recipe-4421", failure.getMDCPropertyMap().get("correlationId"));
            assertFalse(failure.getFormattedMessage().contains("Pancakes"));
            assertFalse(failure.getFormattedMessage().contains("Bearer"));
        } finally {
            logger.detachAppender(appender);
        }
    }
}
