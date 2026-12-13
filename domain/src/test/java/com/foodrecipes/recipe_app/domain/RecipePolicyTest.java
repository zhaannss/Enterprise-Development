package com.foodrecipes.recipe_app.domain;

import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

import static org.junit.jupiter.api.Assertions.*;

class RecipePolicyTest {

    private final RecipePolicy policy = new RecipePolicy();

    @ParameterizedTest
    @CsvSource({
            "DRAFT, MODERATION",
            "MODERATION, PUBLISHED"
    })
    void shouldAllowValidTransitions(RecipeStatus from, RecipeStatus to) {
        RecipeStatus result = policy.move(from, to);
        assertEquals(to, result);
    }

    @ParameterizedTest
    @CsvSource({
            "PUBLISHED, DRAFT",
            "REJECTED, PUBLISHED"
    })
    void shouldBlockForbiddenTransitions(RecipeStatus from, RecipeStatus to) {
        assertThrows(IllegalStateException.class, () -> policy.move(from, to));
    }
}
