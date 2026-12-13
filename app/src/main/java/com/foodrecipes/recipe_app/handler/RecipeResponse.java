package com.foodrecipes.recipe_app.handler;

import com.foodrecipes.recipe_app.domain.Recipe;

import java.util.UUID;

public record RecipeResponse(UUID id, String businessKey, String status, String title) {

    static RecipeResponse from(Recipe recipe) {
        return new RecipeResponse(UUID.fromString(recipe.id().value()),
                recipe.businessKey(), recipe.status().name(), recipe.title());
    }
}
