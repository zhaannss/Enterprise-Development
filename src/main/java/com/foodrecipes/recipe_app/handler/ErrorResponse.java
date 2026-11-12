package com.foodrecipes.recipe_app.handler;

public record ErrorResponse(String code, String message, String correlationId) {
}
