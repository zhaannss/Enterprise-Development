package com.foodrecipes.recipe_app.config;

import com.foodrecipes.recipe_app.domain.RecipeId;
import com.foodrecipes.recipe_app.domain.RecipeNotifier;
import com.foodrecipes.recipe_app.domain.RecipeStatus;
import com.foodrecipes.recipe_app.domain.Rule;
import org.springframework.stereotype.Service;

@Service
public class RecipeService {

    private final Rule rules;
    private final RecipeNotifier notifier;

    public RecipeService(Rule rules, RecipeNotifier notifier) {
        this.rules = rules;
        this.notifier = notifier;
    }

    public RecipeStatus move(RecipeId id, RecipeStatus from, RecipeStatus to) {
        rules.check(from, to);
        if (to == RecipeStatus.PUBLISHED) {
            notifier.published(id);
        }
        return to;
    }
}
