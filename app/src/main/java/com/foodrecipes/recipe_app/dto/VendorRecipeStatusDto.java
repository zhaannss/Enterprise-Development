package com.foodrecipes.recipe_app.dto;

import com.foodrecipes.recipe_app.domain.RecipeStatus;

public record VendorRecipeStatusDto(String vendorStatus) {

    public RecipeStatus toRecipeStatus() {
        if (vendorStatus == null || vendorStatus.isBlank()) {
            throw new IllegalArgumentException("Vendor status cannot be null or blank");
        }
        return RecipeStatus.valueOf(vendorStatus.trim().toUpperCase());
    }
}
