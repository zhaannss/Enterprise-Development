package com.foodrecipes.recipe_app.persistence;

import com.foodrecipes.recipe_app.config.Application;
import com.foodrecipes.recipe_app.domain.RecipeId;
import com.foodrecipes.recipe_app.domain.RecipeStatus;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.dao.DataIntegrityViolationException;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest(classes = Application.class)
class RecipeRepositoryTest {

    @Autowired
    private RecipeRepository recipes;

    @BeforeEach
    void emptyTable() {
        recipes.deleteAllInBatch();
    }

    @Test
    void savedRecipeIsCountedAndReadBack() {
        RecipeId id = RecipeId.newId();
        recipes.saveAndFlush(new RecipeEntity(id, "RC-1", RecipeStatus.MODERATION, "Plov"));

        assertEquals(1, recipes.countByBusinessKey("RC-1"));
        RecipeEntity found = recipes.findByBusinessKey("RC-1").orElseThrow();
        assertEquals(id.value(), found.getId().toString());
        assertEquals(RecipeStatus.MODERATION, found.getStatus());
        assertEquals("Plov", found.getTitle());
        assertNotNull(found.getCreatedAt());
    }

    @Test
    void missingKeyCountsZero() {
        assertEquals(0, recipes.countByBusinessKey("RC-404"));
        assertTrue(recipes.findByBusinessKey("RC-404").isEmpty());
    }

    @Test
    void duplicateBusinessKeyIsRejectedByTheDatabase() {
        recipes.saveAndFlush(new RecipeEntity(RecipeId.newId(), "RC-2", RecipeStatus.DRAFT, "Beshbarmak"));
        assertThrows(DataIntegrityViolationException.class, () -> recipes.saveAndFlush(
                new RecipeEntity(RecipeId.newId(), "RC-2", RecipeStatus.DRAFT, "Beshbarmak again")));
    }
}
