package com.foodrecipes.recipe_app.domain;

/** Someone tried to register an email that already has an account. The API answers 409. */
public class DuplicateEmail extends RuntimeException {

    public DuplicateEmail(String email) {
        super("email already registered: " + email);
    }
}
