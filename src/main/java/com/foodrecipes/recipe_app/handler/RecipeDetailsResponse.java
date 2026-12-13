package com.foodrecipes.recipe_app.handler;

import com.foodrecipes.recipe_app.persistence.RecipeEntity;
import com.foodrecipes.recipe_app.persistence.RecipeIngredientEntity;
import com.foodrecipes.recipe_app.persistence.RecipeStepEntity;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

public record RecipeDetailsResponse(
        UUID id,
        String businessKey,
        String title,
        String description,
        String category,
        String mainImageUrl,
        String preparationTime,
        String cookingTime,
        Integer servings,
        String difficulty,
        String status,
        Instant createdAt,
        AuthorResponse author,
        List<IngredientResponse> ingredients,
        List<StepResponse> steps
) {
    public static RecipeDetailsResponse from(RecipeEntity entity) {
        AuthorResponse author = entity.getAuthor() == null
                ? null
                : new AuthorResponse(entity.getAuthor().getUsername(), entity.getAuthor().getEmail());
        return new RecipeDetailsResponse(
                entity.getId(),
                entity.getBusinessKey(),
                entity.getTitle(),
                entity.getDescription(),
                entity.getCategory(),
                entity.getMainImageUrl(),
                entity.getPreparationTime(),
                entity.getCookingTime(),
                entity.getServings(),
                entity.getDifficulty(),
                entity.getStatus().name(),
                entity.getCreatedAt(),
                author,
                entity.getIngredients().stream()
                        .map(RecipeDetailsResponse::ingredient)
                        .toList(),
                entity.getSteps().stream()
                        .map(RecipeDetailsResponse::step)
                        .toList()
        );
    }

    private static IngredientResponse ingredient(RecipeIngredientEntity value) {
        return new IngredientResponse(value.getName(), value.getQuantity(), value.getUnit());
    }

    private static StepResponse step(RecipeStepEntity value) {
        return new StepResponse(value.getStepNumber(), value.getInstruction(), value.getImageUrl());
    }

    public record AuthorResponse(String username, String email) {}
    public record IngredientResponse(String name, String quantity, String unit) {}
    public record StepResponse(Integer stepNumber, String instruction, String imageUrl) {}
}
