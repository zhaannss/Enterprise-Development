package com.foodrecipes.recipe_app.domain;

public interface Rule {

    void check(RecipeStatus from, RecipeStatus to);
}
