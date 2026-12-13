package com.foodrecipes.recipe_app.config;

import com.foodrecipes.recipe_app.domain.IllegalTransition;
import com.foodrecipes.recipe_app.domain.RecipeId;
import com.foodrecipes.recipe_app.domain.RecipeNotFound;
import com.foodrecipes.recipe_app.domain.RecipeStatus;
import com.foodrecipes.recipe_app.persistence.RecipeEntity;
import com.foodrecipes.recipe_app.persistence.RecipeRepository;
import com.foodrecipes.recipe_app.persistence.SavedRecipeEntity;
import com.foodrecipes.recipe_app.persistence.SavedRecipeRepository;
import com.foodrecipes.recipe_app.persistence.UserAccountEntity;
import com.foodrecipes.recipe_app.persistence.UserAccountRepository;
import org.springframework.data.domain.PageRequest;
import org.springframework.security.authentication.InsufficientAuthenticationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.UUID;
import java.util.function.Function;

@Service
public class RecipeLibraryService {

    private static final int PROFILE_LIMIT = 100;

    private final UserAccountRepository users;
    private final RecipeRepository recipes;
    private final SavedRecipeRepository saved;

    public RecipeLibraryService(UserAccountRepository users, RecipeRepository recipes, SavedRecipeRepository saved) {
        this.users = users;
        this.recipes = recipes;
        this.saved = saved;
    }

    public record Profile<T>(String username, String email, String role, Instant createdAt,
                             List<T> recipes, List<T> publishedRecipes, List<T> pendingRecipes,
                             List<T> savedRecipes) {
    }

    @Transactional(readOnly = true)
    public <T> Profile<T> profile(String username, Function<RecipeEntity, T> view) {
        UserAccountEntity user = account(username);
        List<RecipeEntity> own = recipes.findByAuthorUsername(username, PageRequest.of(0, PROFILE_LIMIT)).getContent();
        return new Profile<>(
                user.getUsername(),
                user.getEmail(),
                user.getRole().name(),
                user.getCreatedAt(),
                own.stream().map(view).toList(),
                own.stream().filter(r -> r.getStatus() == RecipeStatus.PUBLISHED).map(view).toList(),
                own.stream().filter(r -> r.getStatus() == RecipeStatus.MODERATION).map(view).toList(),
                saved.findRecipesByUserId(user.getId()).stream().map(view).toList());
    }

    @Transactional(readOnly = true)
    public <T> List<T> saved(String username, Function<RecipeEntity, T> view) {
        return saved.findRecipesByUserId(account(username).getId()).stream().map(view).toList();
    }

    @Transactional
    public <T> T save(String username, UUID recipeId, Function<RecipeEntity, T> view) {
        UserAccountEntity user = account(username);
        RecipeEntity recipe = recipes.findById(recipeId)
                .orElseThrow(() -> new RecipeNotFound(new RecipeId(recipeId.toString())));
        if (recipe.getStatus() != RecipeStatus.PUBLISHED) {
            throw new IllegalTransition("Only published recipes can be saved.");
        }
        if (!saved.existsByUserIdAndRecipeId(user.getId(), recipeId)) {
            saved.saveAndFlush(new SavedRecipeEntity(UUID.randomUUID(), user, recipe));
        }
        return view.apply(recipe);
    }

    @Transactional
    public void unsave(String username, UUID recipeId) {
        UserAccountEntity user = account(username);
        saved.findByUserIdAndRecipeId(user.getId(), recipeId).ifPresent(saved::delete);
    }

    private UserAccountEntity account(String username) {
        return users.findByUsername(username)
                .orElseThrow(() -> new InsufficientAuthenticationException("account no longer exists"));
    }
}
