package com.foodrecipes.recipe_app.config;

import com.foodrecipes.recipe_app.domain.DuplicateRecipe;
import com.foodrecipes.recipe_app.domain.RecipeId;
import com.foodrecipes.recipe_app.domain.RecipeStatus;
import com.foodrecipes.recipe_app.persistence.RecipeEntity;
import com.foodrecipes.recipe_app.persistence.RecipeRepository;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.sql.SQLException;

@Service
public class RecipeRegistrationService {

    private final RecipeRepository recipes;

    public RecipeRegistrationService(RecipeRepository recipes) {
        this.recipes = recipes;
    }

    @Transactional
    public void register(RecipeId id, String businessKey, String title) {
        if (id == null) {
            throw new IllegalArgumentException("Recipe ID cannot be null");
        }
        requireText(businessKey, "Business key");
        requireText(title, "Title");
        try {
            recipes.saveAndFlush(new RecipeEntity(id, businessKey, RecipeStatus.DRAFT, title));
        } catch (DataIntegrityViolationException ex) {
            throw translate(ex, businessKey);
        }
    }

    @Transactional
    public void insertTwice(String businessKey) {
        recipes.saveAndFlush(new RecipeEntity(RecipeId.newId(), businessKey, RecipeStatus.DRAFT, "Pancakes"));
        try {
            recipes.saveAndFlush(new RecipeEntity(RecipeId.newId(), businessKey, RecipeStatus.DRAFT, "Pancakes again"));
        } catch (DataIntegrityViolationException ex) {
            throw translate(ex, businessKey);
        }
    }

    private static RuntimeException translate(DataIntegrityViolationException ex, String businessKey) {
        if (ex.getMostSpecificCause() instanceof SQLException sql && "23505".equals(sql.getSQLState())) {
            return new DuplicateRecipe(businessKey);
        }
        return ex;
    }

    private static void requireText(String value, String name) {
        if (value == null || value.isBlank()) {
            throw new IllegalArgumentException(name + " cannot be null or blank");
        }
    }
}
