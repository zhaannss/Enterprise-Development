package com.foodrecipes.recipe_app.domain;

public final class RejectedStopRule implements Rule {

    @Override
    public void check(RecipeStatus from, RecipeStatus to) {
        if (from == RecipeStatus.REJECTED) {
            throw new IllegalStateException("Rejected recipes cannot change status.");
        }
    }
}
