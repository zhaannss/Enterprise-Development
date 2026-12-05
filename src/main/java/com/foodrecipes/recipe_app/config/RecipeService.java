package com.foodrecipes.recipe_app.config;

import com.foodrecipes.recipe_app.domain.DownstreamRejected;
import com.foodrecipes.recipe_app.domain.DownstreamUnavailable;
import com.foodrecipes.recipe_app.domain.Recipe;
import com.foodrecipes.recipe_app.domain.RecipeId;
import com.foodrecipes.recipe_app.domain.RecipeNotFound;
import com.foodrecipes.recipe_app.domain.RecipeNotifier;
import com.foodrecipes.recipe_app.domain.RecipeStatus;
import com.foodrecipes.recipe_app.domain.Rule;
import com.foodrecipes.recipe_app.persistence.RecipeEntity;
import com.foodrecipes.recipe_app.persistence.RecipeRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;
import org.springframework.transaction.support.TransactionOperations;

import java.util.UUID;

/**
 * Status changes of a recipe. The actor is always the authenticated name passed in by the controller,
 * never a field from the JSON body. Approve is the locked action: SENIOR only, the same role as the URL rule.
 *
 * <p>Publishing notifies the downstream system as a <b>side effect after commit</b>: the row is committed first,
 * then the notifier is called once. A timeout, 429, 5xx or 4xx from downstream is logged and does not undo
 * or fail the approve. A second approve finds the row already PUBLISHED and does not call downstream again.
 */
@Service
public class RecipeService {

    private static final Logger log = LoggerFactory.getLogger(RecipeService.class);

    private final Rule rules;
    private final RecipeNotifier notifier;
    private final RecipeRepository recipes;
    private final TransactionOperations tx;

    public RecipeService(Rule rules, RecipeNotifier notifier, RecipeRepository recipes, TransactionOperations tx) {
        this.rules = rules;
        this.notifier = notifier;
        this.recipes = recipes;
        this.tx = tx;
    }

    /** DRAFT to MODERATION. Both roles. */
    public Recipe submit(RecipeId id, String actor) {
        return change(id, RecipeStatus.MODERATION, actor);
    }

    /** MODERATION to PUBLISHED. The locked action. */
    @PreAuthorize("hasRole('SENIOR')")
    public Recipe approve(RecipeId id, String actor) {
        return change(id, RecipeStatus.PUBLISHED, actor);
    }

    private Recipe change(RecipeId id, RecipeStatus to, String actor) {
        // the transaction ends here: the row is committed before anything is sent downstream
        Moved moved = tx.execute(status -> persist(id, to, actor));
        if (moved.changed() && to == RecipeStatus.PUBLISHED) {
            notifyPublished(id);
        }
        return moved.recipe();
    }

    private Moved persist(RecipeId id, RecipeStatus to, String actor) {
        RecipeEntity entity = recipes.findById(UUID.fromString(id.value()))
                .orElseThrow(() -> new RecipeNotFound(id));
        RecipeStatus from = entity.getStatus();
        if (from == to) {
            // a retry: same answer, no write, no second notification
            return new Moved(toRecipe(id, entity), false);
        }
        rules.check(from, to);
        entity.changeStatus(to);
        recipes.saveAndFlush(entity);
        log.info("recipe {} moved {} -> {}", id.value(), from, to);
        return new Moved(toRecipe(id, entity), true);
    }

    private void notifyPublished(RecipeId id) {
        try {
            notifier.published(id);
        } catch (DownstreamUnavailable | DownstreamRejected ex) {
            // the id in the line comes from the log pattern (MDC); no title, no token
            log.info("downstream notifier failed, recipe {} stays PUBLISHED: {}", id.value(), ex.getMessage());
        }
    }

    private static Recipe toRecipe(RecipeId id, RecipeEntity entity) {
        return new Recipe(id, entity.getBusinessKey(), entity.getStatus(), entity.getTitle());
    }

    private record Moved(Recipe recipe, boolean changed) {
    }
}
