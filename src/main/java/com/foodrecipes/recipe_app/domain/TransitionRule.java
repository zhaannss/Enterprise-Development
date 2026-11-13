package com.foodrecipes.recipe_app.domain;

public final class TransitionRule implements Rule {

    private final RecipePolicy policy;

    public TransitionRule(RecipePolicy policy) {
        this.policy = policy;
    }

    @Override
    public void check(RecipeStatus from, RecipeStatus to) {
        policy.move(from, to);
    }
}
