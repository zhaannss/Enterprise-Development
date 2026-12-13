package com.foodrecipes.recipe_app.handler;

import com.foodrecipes.recipe_app.config.RecipeLibraryService;
import org.springframework.http.MediaType;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping(path = "/api/v1/profile", produces = MediaType.APPLICATION_JSON_VALUE)
public class ProfileController {

    private final RecipeLibraryService library;

    public ProfileController(RecipeLibraryService library) {
        this.library = library;
    }

    @GetMapping
    public RecipeLibraryService.Profile<RecipeDetailsResponse> profile(Authentication authentication) {
        return library.profile(authentication.getName(), RecipeDetailsResponse::from);
    }
}
