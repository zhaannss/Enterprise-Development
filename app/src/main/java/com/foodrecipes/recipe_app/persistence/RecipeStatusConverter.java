package com.foodrecipes.recipe_app.persistence;

import com.foodrecipes.recipe_app.domain.RecipeStatus;
import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

@Converter
public class RecipeStatusConverter implements AttributeConverter<RecipeStatus, String> {
    @Override
    public String convertToDatabaseColumn(RecipeStatus status) {
        return status == null ? null : status.name();
    }

    @Override
    public RecipeStatus convertToEntityAttribute(String status) {
        return status == null ? null : RecipeStatus.valueOf(status);
    }
}
