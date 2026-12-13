package com.foodrecipes.recipe_app.handler;

import com.foodrecipes.recipe_app.persistence.RecipeEntity;
import com.foodrecipes.recipe_app.persistence.RecipeRepository;
import com.foodrecipes.recipe_app.persistence.SavedRecipeEntity;
import com.foodrecipes.recipe_app.persistence.SavedRecipeRepository;
import com.foodrecipes.recipe_app.persistence.UserAccountRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping(path = "/api/v1/saved-recipes", produces = MediaType.APPLICATION_JSON_VALUE)
public class SavedRecipeController {
    private final SavedRecipeRepository saved;
    private final RecipeRepository recipes;
    private final UserAccountRepository users;

    public SavedRecipeController(SavedRecipeRepository saved, RecipeRepository recipes, UserAccountRepository users) {
        this.saved = saved;
        this.recipes = recipes;
        this.users = users;
    }

    @GetMapping
    public List<RecipeDetailsResponse> list(Authentication authentication) {
        var user = users.findByEmail(authentication.getName()).orElseThrow();
        return saved.findRecipesByUserId(user.getId()).stream().map(RecipeDetailsResponse::from).toList();
    }

    @PostMapping("/{id}")
    @ResponseStatus(HttpStatus.CREATED)
    public RecipeDetailsResponse save(@PathVariable UUID id, Authentication authentication) {
        var user = users.findByEmail(authentication.getName()).orElseThrow();
        var recipe = recipes.findById(id).orElseThrow();
        if (recipe.getStatus() != com.foodrecipes.recipe_app.domain.RecipeStatus.PUBLISHED) {
            throw new IllegalArgumentException("Only published recipes can be saved");
        }
        if (!saved.existsByUserIdAndRecipeId(user.getId(), id)) {
            saved.saveAndFlush(new SavedRecipeEntity(UUID.randomUUID(), user, recipe));
        }
        return RecipeDetailsResponse.from(recipe);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void remove(@PathVariable UUID id, Authentication authentication) {
        var user = users.findByEmail(authentication.getName()).orElseThrow();
        saved.findByUserIdAndRecipeId(user.getId(), id).ifPresent(saved::delete);
    }
}
