package com.foodrecipes.recipe_app.domain;

/** Someone tried to register a username that already exists. The API answers 409. */
public class DuplicateUsername extends RuntimeException {

    public DuplicateUsername(String username) {
        super("username already taken: " + username);
    }
}
