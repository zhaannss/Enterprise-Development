package com.foodrecipes.recipe_app.handler;

import com.foodrecipes.recipe_app.config.RecipeLibraryService;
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

    private final RecipeLibraryService library;

    public SavedRecipeController(RecipeLibraryService library) {
        this.library = library;
    }

    @GetMapping
    public List<RecipeDetailsResponse> list(Authentication authentication) {
        return library.saved(authentication.getName(), RecipeDetailsResponse::from);
    }

    @PostMapping("/{id}")
    @ResponseStatus(HttpStatus.CREATED)
    public RecipeDetailsResponse save(@PathVariable UUID id, Authentication authentication) {
        return library.save(authentication.getName(), id, RecipeDetailsResponse::from);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void remove(@PathVariable UUID id, Authentication authentication) {
        library.unsave(authentication.getName(), id);
    }
}
