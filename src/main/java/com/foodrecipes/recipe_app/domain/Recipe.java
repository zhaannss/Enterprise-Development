package com.foodrecipes.recipe_app.domain;

public record Recipe(RecipeId id, String businessKey, RecipeStatus status, String title) {
}
