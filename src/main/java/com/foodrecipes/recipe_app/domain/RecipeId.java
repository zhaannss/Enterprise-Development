package com.foodrecipes.recipe_app.domain;

public record RecipeId(String value) {
    public RecipeId {
        if (value == null || value.isBlank()) {
            throw new IllegalArgumentException("Recipe ID cannot be null or blank");
        }
    }
}
