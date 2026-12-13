package com.foodrecipes.recipe_app.config;

import com.foodrecipes.recipe_app.domain.DuplicateRecipe;
import com.foodrecipes.recipe_app.domain.Recipe;
import com.foodrecipes.recipe_app.domain.RecipeId;
import com.foodrecipes.recipe_app.domain.RecipeNotFound;
import com.foodrecipes.recipe_app.domain.RecipeStatus;
import com.foodrecipes.recipe_app.persistence.RecipeEntity;
import com.foodrecipes.recipe_app.persistence.RecipeRepository;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.foodrecipes.recipe_app.persistence.UserAccountEntity;
import com.foodrecipes.recipe_app.persistence.RecipeIngredientEntity;
import com.foodrecipes.recipe_app.persistence.RecipeStepEntity;
import com.foodrecipes.recipe_app.handler.CreateRecipeRequest;
import com.foodrecipes.recipe_app.persistence.UserAccountRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.authentication.InsufficientAuthenticationException;

import java.sql.SQLException;
import java.util.UUID;
import java.util.function.Function;

@Service
public class RecipeRegistrationService {

    private final RecipeRepository recipes;
    private final UserAccountRepository users;

    public RecipeRegistrationService(RecipeRepository recipes, UserAccountRepository users) {
        this.recipes = recipes;
        this.users = users;
    }

    @Transactional
    public <T> T createFor(String username, CreateRecipeRequest request, Function<RecipeEntity, T> view) {
        return view.apply(registerFull(RecipeId.newId(), request, account(username)));
    }

    @Transactional(readOnly = true)
    public <T> T view(RecipeId id, Function<RecipeEntity, T> view) {
        return recipes.findById(UUID.fromString(id.value()))
                .map(view)
                .orElseThrow(() -> new RecipeNotFound(id));
    }

    @Transactional(readOnly = true)
    public <T> Page<T> published(String search, String category, Pageable pageable, Function<RecipeEntity, T> view) {
        if (search != null && !search.isBlank()) {
            return recipes.findByStatusAndTitleContainingIgnoreCase(RecipeStatus.PUBLISHED, search.trim(), pageable)
                    .map(view);
        }
        if (category != null && !category.isBlank()) {
            return recipes.findByStatusAndCategoryIgnoreCase(RecipeStatus.PUBLISHED, category.trim(), pageable)
                    .map(view);
        }
        return recipes.findByStatus(RecipeStatus.PUBLISHED, pageable).map(view);
    }

    @Transactional(readOnly = true)
    public <T> Page<T> byAuthor(String username, Pageable pageable, Function<RecipeEntity, T> view) {
        return recipes.findByAuthorUsername(username, pageable).map(view);
    }

    @Transactional(readOnly = true)
    public <T> Page<T> pending(Pageable pageable, Function<RecipeEntity, T> view) {
        return recipes.findByStatus(RecipeStatus.MODERATION, pageable).map(view);
    }

    private UserAccountEntity account(String username) {
        return users.findByUsername(username)
                .orElseThrow(() -> new InsufficientAuthenticationException("account no longer exists"));
    }

    @Transactional
    public Recipe register(RecipeId id, String businessKey, String title) {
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
        return new Recipe(id, businessKey, RecipeStatus.DRAFT, title);
    }

    @Transactional(readOnly = true)
    public Recipe find(RecipeId id) {
        return recipes.findById(UUID.fromString(id.value()))
                .map(RecipeRegistrationService::toRecipe)
                .orElseThrow(() -> new RecipeNotFound(id));
    }

    @Transactional
    public RecipeEntity registerFull(RecipeId id, CreateRecipeRequest request, UserAccountEntity author) {
        if (id == null) throw new IllegalArgumentException("Recipe ID cannot be null");
        requireText(request.businessKey(), "Business key");
        requireText(request.title(), "Title");
        try {
            RecipeEntity entity = new RecipeEntity(id, request.businessKey(), RecipeStatus.DRAFT, request.title());
            entity.setDetails(author, request.description(), request.category(), request.mainImageUrl(),
                    request.preparationTime(), request.cookingTime(), request.servings(), request.difficulty());
            for (int i = 0; i < request.ingredients().size(); i++) {
                CreateRecipeRequest.IngredientRequest item = request.ingredients().get(i);
                entity.getIngredients().add(new RecipeIngredientEntity(UUID.randomUUID(), entity,
                        item.name(), item.quantity(), item.unit(), i));
            }
            for (int i = 0; i < request.steps().size(); i++) {
                CreateRecipeRequest.StepRequest item = request.steps().get(i);
                entity.getSteps().add(new RecipeStepEntity(UUID.randomUUID(), entity,
                        i + 1, item.instruction(), item.imageUrl()));
            }
            return recipes.saveAndFlush(entity);
        } catch (DataIntegrityViolationException ex) {
            throw translate(ex, request.businessKey());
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

    private static Recipe toRecipe(RecipeEntity entity) {
        return new Recipe(new RecipeId(entity.getId().toString()),
                entity.getBusinessKey(), entity.getStatus(), entity.getTitle());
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
