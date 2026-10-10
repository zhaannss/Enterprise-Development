package com.foodrecipes.recipe_app.domain;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.NullAndEmptySource;
import org.junit.jupiter.params.provider.ValueSource;

import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

class RecipeIdTest {

    @ParameterizedTest
    @NullAndEmptySource
    @ValueSource(strings = {" ", "\t"})
    void nullOrBlankIdThrows(String value) {
        assertThrows(IllegalArgumentException.class, () -> new RecipeId(value));
    }

    @Test
    void newIdIsAUniqueUuid() {
        RecipeId id = RecipeId.newId();
        assertDoesNotThrow(() -> UUID.fromString(id.value()));
        assertNotEquals(id, RecipeId.newId());
    }
}
