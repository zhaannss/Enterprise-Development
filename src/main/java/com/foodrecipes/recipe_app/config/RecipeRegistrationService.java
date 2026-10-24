package com.foodrecipes.recipe_app.config;

import com.foodrecipes.recipe_app.domain.DuplicateRecipe;
import com.foodrecipes.recipe_app.domain.RecipeId;
import com.foodrecipes.recipe_app.domain.RecipeStatus;
import com.foodrecipes.recipe_app.persistence.RecipeJdbc;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class RecipeRegistrationService {

    private final RecipeJdbc recipes;

    public RecipeRegistrationService(RecipeJdbc recipes) {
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
            recipes.insert(id, businessKey, RecipeStatus.DRAFT, title);
        } catch (DuplicateKeyException ex) {
            throw new DuplicateRecipe(businessKey);
        }
    }

    @Transactional
    public void insertTwice(String businessKey) {
        recipes.insert(RecipeId.newId(), businessKey, RecipeStatus.DRAFT, "Pancakes");
        try {
            recipes.insert(RecipeId.newId(), businessKey, RecipeStatus.DRAFT, "Pancakes again");
        } catch (DuplicateKeyException ex) {
            // Unchecked, so Spring rolls back the first INSERT too.
            throw new DuplicateRecipe(businessKey);
        }
    }

    private static void requireText(String value, String name) {
        if (value == null || value.isBlank()) {
            throw new IllegalArgumentException(name + " cannot be null or blank");
        }
    }
}
