package com.foodrecipes.recipe_app.domain;

public class RecipePolicy {

    public RecipeStatus move(RecipeStatus from, RecipeStatus to) {
        if (from == null || to == null) {
            throw new IllegalArgumentException("Status cannot be null");
        }
        if (from == RecipeStatus.DRAFT && to == RecipeStatus.MODERATION) {
            return to;
        }
        if (from == RecipeStatus.MODERATION && to == RecipeStatus.PUBLISHED) {
            return to;
        }
        throw new IllegalStateException("Transition from " + from + " to " + to + " is forbidden.");
    }
}
