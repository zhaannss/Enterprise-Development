package com.foodrecipes.recipe_app.handler;

import com.foodrecipes.recipe_app.config.RecipeRegistrationService;
import com.foodrecipes.recipe_app.config.RecipeService;
import com.foodrecipes.recipe_app.domain.Recipe;
import com.foodrecipes.recipe_app.domain.RecipeId;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;
import java.util.UUID;

@RestController
@RequestMapping(path = "/api/v1/recipes", produces = MediaType.APPLICATION_JSON_VALUE)
public class RecipeController {

    private final RecipeRegistrationService recipes;
    private final RecipeService statuses;

    public RecipeController(RecipeRegistrationService recipes, RecipeService statuses) {
        this.recipes = recipes;
        this.statuses = statuses;
    }

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    @Operation(summary = "Create a recipe")
    @ApiResponse(responseCode = "201", description = "Created; Location points to the new recipe")
    @ApiResponse(responseCode = "400", description = "VALIDATION",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    @ApiResponse(responseCode = "409", description = "DUPLICATE business key",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    public ResponseEntity<RecipeResponse> create(@Valid @RequestBody CreateRecipeRequest request) {
        Recipe created = recipes.register(RecipeId.newId(), request.businessKey(), request.title());
        URI location = ServletUriComponentsBuilder.fromCurrentRequest()
                .path("/{id}")
                .buildAndExpand(created.id().value())
                .toUri();
        return ResponseEntity.created(location).body(RecipeResponse.from(created));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Read a recipe by its UUID")
    @ApiResponse(responseCode = "200", description = "Found")
    @ApiResponse(responseCode = "404", description = "NOT_FOUND",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    public RecipeResponse get(@PathVariable UUID id) {
        return RecipeResponse.from(recipes.find(new RecipeId(id.toString())));
    }

    @PostMapping("/{id}/submit")
    @Operation(summary = "Send a DRAFT recipe to moderation (both roles)")
    @ApiResponse(responseCode = "200", description = "Now MODERATION")
    @ApiResponse(responseCode = "401", description = "UNAUTHENTICATED",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    @ApiResponse(responseCode = "404", description = "NOT_FOUND",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    @ApiResponse(responseCode = "409", description = "ILLEGAL_TRANSITION",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    public RecipeResponse submit(@PathVariable UUID id, Authentication authentication) {
        return RecipeResponse.from(statuses.submit(new RecipeId(id.toString()), authentication.getName()));
    }

    @PostMapping("/{id}/approve")
    @Operation(summary = "Publish a recipe in MODERATION (SENIOR only, the locked action)")
    @ApiResponse(responseCode = "200", description = "Now PUBLISHED (also when the downstream notification failed after commit; 503 and 422 are not part of this operation)")
    @ApiResponse(responseCode = "401", description = "UNAUTHENTICATED",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    @ApiResponse(responseCode = "403", description = "FORBIDDEN, not allowed for your role",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    @ApiResponse(responseCode = "404", description = "NOT_FOUND",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    @ApiResponse(responseCode = "409", description = "ILLEGAL_TRANSITION",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    public RecipeResponse approve(@PathVariable UUID id, Authentication authentication) {
        return RecipeResponse.from(statuses.approve(new RecipeId(id.toString()), authentication.getName()));
    }
}
