package com.foodrecipes.recipe_app.config;

import com.foodrecipes.recipe_app.domain.RecipeStatus;
import com.foodrecipes.recipe_app.domain.Rule;
import org.springframework.stereotype.Service;

@Service
public class RecipeService {

    private final Rule rules;

    public RecipeService(Rule rules) {
        this.rules = rules;
    }

    public RecipeStatus move(RecipeStatus from, RecipeStatus to) {
        rules.check(from, to);
        return to;
    }
}
