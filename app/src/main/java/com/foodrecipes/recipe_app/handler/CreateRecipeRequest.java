package com.foodrecipes.recipe_app.handler;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.util.ArrayList;
import java.util.List;

public record CreateRecipeRequest(
        @Schema(example = "RC-1042", requiredMode = Schema.RequiredMode.REQUIRED)
        @NotBlank
        String businessKey,

        @Schema(example = "Pancakes", maxLength = 120, requiredMode = Schema.RequiredMode.REQUIRED)
        @NotBlank
        @Size(max = 120)
        String title,
        String description,
        String category,
        String mainImageUrl,
        String preparationTime,
        String cookingTime,
        Integer servings,
        String difficulty,
        List<IngredientRequest> ingredients,
        List<StepRequest> steps
) {
    public CreateRecipeRequest {
        ingredients = ingredients == null ? new ArrayList<>() : ingredients;
        steps = steps == null ? new ArrayList<>() : steps;
    }

    public CreateRecipeRequest(String businessKey, String title) {
        this(businessKey, title, null, null, null, null, null, null, null, null, null);
    }

    public record IngredientRequest(
            @NotBlank String name,
            String quantity,
            String unit
    ) {}

    public record StepRequest(
            @NotBlank String instruction,
            String imageUrl
    ) {}
}
