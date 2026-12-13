package com.foodrecipes.recipe_app.domain;

public record RecipeAccount(String username, String password) {

    public RecipeAccount {
        if (username == null || username.isBlank()) {
            throw new IllegalArgumentException(
                    "Username cannot be null or blank"
            );
        }
        if (password == null || password.isBlank()) {
            throw new IllegalArgumentException(
                    "Password cannot be null or blank"
            );
        }
    }
}
