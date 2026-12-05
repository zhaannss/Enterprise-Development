package com.foodrecipes.recipe_app.domain;

/** The downstream system could not answer in time or answered "try later" (timeout, 429, 5xx). */
public class DownstreamUnavailable extends RuntimeException {

    public DownstreamUnavailable(String message) {
        super(message);
    }
}
