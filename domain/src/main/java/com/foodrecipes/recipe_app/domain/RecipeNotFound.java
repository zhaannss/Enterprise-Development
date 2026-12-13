package com.foodrecipes.recipe_app.domain;

public class RecipeNotFound extends RuntimeException {

    public RecipeNotFound(RecipeId id) {
        super("recipe not found: " + id.value());
    }
}
