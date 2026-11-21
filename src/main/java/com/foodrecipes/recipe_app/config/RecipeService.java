package com.foodrecipes.recipe_app.config;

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
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

/**
 * Status changes of a recipe. The actor is always the authenticated name passed in by the controller,
 * never a field from the JSON body. Approve is the locked action: SENIOR only, the same role as the URL rule.
 */
@Service
public class RecipeService {

    private static final Logger log = LoggerFactory.getLogger(RecipeService.class);

    private final Rule rules;
    private final RecipeNotifier notifier;
    private final RecipeRepository recipes;

    public RecipeService(Rule rules, RecipeNotifier notifier, RecipeRepository recipes) {
        this.rules = rules;
        this.notifier = notifier;
        this.recipes = recipes;
    }

    /** DRAFT to MODERATION. Both roles. */
    @Transactional
    public Recipe submit(RecipeId id, String actor) {
        return change(id, RecipeStatus.MODERATION, actor);
    }

    /** MODERATION to PUBLISHED. The locked action. */
    @PreAuthorize("hasRole('SENIOR')")
    @Transactional
    public Recipe approve(RecipeId id, String actor) {
        return change(id, RecipeStatus.PUBLISHED, actor);
    }

    /** Checks the rules and notifies on publish. Persists nothing. */
    public RecipeStatus move(RecipeId id, RecipeStatus from, RecipeStatus to) {
        rules.check(from, to);
        if (to == RecipeStatus.PUBLISHED) {
            notifier.published(id);
        }
        return to;
    }

    private Recipe change(RecipeId id, RecipeStatus to, String actor) {
        RecipeEntity entity = recipes.findById(UUID.fromString(id.value()))
                .orElseThrow(() -> new RecipeNotFound(id));
        RecipeStatus from = entity.getStatus();
        move(id, from, to);
        entity.changeStatus(to);
        recipes.saveAndFlush(entity);
        log.info("recipe {} moved {} -> {} by {}", id.value(), from, to, actor);
        return new Recipe(id, entity.getBusinessKey(), entity.getStatus(), entity.getTitle());
    }
}
