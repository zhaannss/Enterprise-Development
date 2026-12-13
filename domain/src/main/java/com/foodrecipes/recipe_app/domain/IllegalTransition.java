package com.foodrecipes.recipe_app.domain;

/** A status move the recipe policy forbids. The row does not change; the API answers 409. */
public class IllegalTransition extends IllegalStateException {

    public IllegalTransition(String message) {
        super(message);
    }
}
