package com.foodrecipes.recipe_app.domain;

public class DuplicateRecipe extends RuntimeException {

    public DuplicateRecipe(String businessKey) {
        super("duplicate recipe: " + businessKey);
    }
}
