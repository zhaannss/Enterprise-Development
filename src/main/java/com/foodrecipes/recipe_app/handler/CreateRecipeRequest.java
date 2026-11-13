package com.foodrecipes.recipe_app.handler;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CreateRecipeRequest(
        @Schema(example = "RC-1042", requiredMode = Schema.RequiredMode.REQUIRED)
        @NotBlank
        String businessKey,

        @Schema(example = "Pancakes", maxLength = 120, requiredMode = Schema.RequiredMode.REQUIRED)
        @NotBlank
        @Size(max = 120)
        String title
) {
}
