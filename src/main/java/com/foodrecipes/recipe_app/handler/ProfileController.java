package com.foodrecipes.recipe_app.handler;

import com.foodrecipes.recipe_app.persistence.RecipeEntity;
import com.foodrecipes.recipe_app.persistence.RecipeRepository;
import com.foodrecipes.recipe_app.persistence.SavedRecipeRepository;
import com.foodrecipes.recipe_app.persistence.UserAccountEntity;
import com.foodrecipes.recipe_app.persistence.UserAccountRepository;
import org.springframework.http.MediaType;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Instant;
import java.util.List;

@RestController
@RequestMapping(path = "/api/v1/profile", produces = MediaType.APPLICATION_JSON_VALUE)
public class ProfileController {
    private final UserAccountRepository users;
    private final RecipeRepository recipes;
    private final SavedRecipeRepository saved;

    public ProfileController(UserAccountRepository users, RecipeRepository recipes, SavedRecipeRepository saved) {
        this.users = users;
        this.recipes = recipes;
        this.saved = saved;
    }

    @GetMapping
    public ProfileResponse profile(Authentication authentication) {
        UserAccountEntity user = users.findByEmail(authentication.getName()).orElseThrow();
        var published = recipes.findByStatus(com.foodrecipes.recipe_app.domain.RecipeStatus.PUBLISHED,
                org.springframework.data.domain.PageRequest.of(0, 100)).getContent();
        List<RecipeEntity> own = recipes.findByAuthorEmail(user.getEmail(),
                org.springframework.data.domain.PageRequest.of(0, 100)).getContent();
        var pending = own.stream()
                .filter(recipe -> recipe.getStatus() == com.foodrecipes.recipe_app.domain.RecipeStatus.MODERATION)
                .map(RecipeDetailsResponse::from).toList();
        var ownPublished = own.stream()
                .filter(recipe -> recipe.getStatus() == com.foodrecipes.recipe_app.domain.RecipeStatus.PUBLISHED)
                .map(RecipeDetailsResponse::from).toList();
        var ownAll = own.stream().map(RecipeDetailsResponse::from).toList();
        var savedRecipes = saved.findRecipesByUserId(user.getId()).stream()
                .map(RecipeDetailsResponse::from).toList();
        return new ProfileResponse(user.getEmail(), user.getRole().name(), user.getCreatedAt(),
                ownAll, ownPublished, pending, savedRecipes);
    }

    public record ProfileResponse(String email, String role, Instant createdAt,
                                  List<RecipeDetailsResponse> recipes,
                                  List<RecipeDetailsResponse> publishedRecipes,
                                  List<RecipeDetailsResponse> pendingRecipes,
                                  List<RecipeDetailsResponse> savedRecipes) {}
}
