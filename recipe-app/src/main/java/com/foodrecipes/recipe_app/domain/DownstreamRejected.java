package com.foodrecipes.recipe_app.domain;

/** The downstream system refused our request (4xx other than 429): we sent something it will never accept. */
public class DownstreamRejected extends RuntimeException {

    public DownstreamRejected(String message) {
        super(message);
    }
}
