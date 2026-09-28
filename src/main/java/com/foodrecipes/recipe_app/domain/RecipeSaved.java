package com.foodrecipes.recipe_app.domain;

public record RecipeSaved(
        RecipeAccount account,
        RecipeId recipeId
) {

    public RecipeSaved {
        if (account == null) {
            throw new IllegalArgumentException(
                    "Account cannot be null"
            );
        }

        if (recipeId == null) {
            throw new IllegalArgumentException(
                    "Recipe ID cannot be null"
            );
        }
    }
}
