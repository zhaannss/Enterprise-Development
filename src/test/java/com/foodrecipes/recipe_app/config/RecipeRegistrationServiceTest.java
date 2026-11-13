package com.foodrecipes.recipe_app.config;

import com.foodrecipes.recipe_app.domain.DuplicateRecipe;
import com.foodrecipes.recipe_app.domain.Recipe;
import com.foodrecipes.recipe_app.domain.RecipeNotFound;
import com.foodrecipes.recipe_app.domain.RecipeId;
import com.foodrecipes.recipe_app.domain.RecipeStatus;
import com.foodrecipes.recipe_app.persistence.RecipeEntity;
import com.foodrecipes.recipe_app.persistence.RecipeRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.NullAndEmptySource;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class RecipeRegistrationServiceTest {

    @Autowired
    private RecipeRegistrationService service;

    @Autowired
    private RecipeRepository recipes;

    @BeforeEach
    void emptyTable() {
        recipes.deleteAllInBatch();
    }

    @Test
    void secondStatementRollsBack() {
        assertThrows(DuplicateRecipe.class, () -> service.insertTwice("RC-1042"));
        assertEquals(0, recipes.countByBusinessKey("RC-1042"));
    }

    @Test
    void secondRequestKeepsTheFirst() {
        service.register(RecipeId.newId(), "RC-1042", "Pancakes");
        assertThrows(DuplicateRecipe.class,
                () -> service.register(RecipeId.newId(), "RC-1042", "Pancakes again"));
        assertEquals(1, recipes.countByBusinessKey("RC-1042"));
    }

    @Test
    void registeredRecipeStartsAsDraft() {
        service.register(RecipeId.newId(), "RC-7", "Manti");
        assertEquals(RecipeStatus.DRAFT,
                recipes.findByBusinessKey("RC-7").map(RecipeEntity::getStatus).orElseThrow());
    }

    @ParameterizedTest
    @NullAndEmptySource
    @ValueSource(strings = " ")
    void blankBusinessKeyIsRejectedInJava(String businessKey) {
        assertThrows(IllegalArgumentException.class,
                () -> service.register(RecipeId.newId(), businessKey, "Manti"));
    }

    @Test
    void findReturnsTheRegisteredRecipe() {
        RecipeId id = RecipeId.newId();
        service.register(id, "RC-8", "Lagman");
        assertEquals(new Recipe(id, "RC-8", RecipeStatus.DRAFT, "Lagman"), service.find(id));
    }

    @Test
    void findOfAnUnknownIdThrowsNotFound() {
        assertThrows(RecipeNotFound.class, () -> service.find(RecipeId.newId()));
    }
}
