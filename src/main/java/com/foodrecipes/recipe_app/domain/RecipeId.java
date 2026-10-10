package com.foodrecipes.recipe_app.domain;

import java.util.UUID;

public record RecipeId(String value) {
    public RecipeId {
        if (value == null || value.isBlank()) {
            throw new IllegalArgumentException("Recipe ID cannot be null or blank");
        }
    }

    public static RecipeId newId() {
        return new RecipeId(UUID.randomUUID().toString());
    }
}
