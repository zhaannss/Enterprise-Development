package com.foodrecipes.recipe_app.handler;

import com.foodrecipes.recipe_app.domain.RecipeId;
import com.foodrecipes.recipe_app.domain.RecipeStatus;
import org.mockito.invocation.InvocationOnMock;

import java.util.List;
import java.util.UUID;

final class RecipeViews {

    private RecipeViews() {
    }

    static RecipeDetailsResponse details(RecipeId id, String businessKey, RecipeStatus status, String title) {
        return new RecipeDetailsResponse(UUID.fromString(id.value()), businessKey, title, null, null, null,
                null, null, null, null, status.name(), null, null, List.of(), List.of());
    }

    static RecipeDetailsResponse createdAsDraft(InvocationOnMock call) {
        CreateRecipeRequest request = call.getArgument(1);
        return details(RecipeId.newId(), request.businessKey(), RecipeStatus.DRAFT, request.title());
    }
}
