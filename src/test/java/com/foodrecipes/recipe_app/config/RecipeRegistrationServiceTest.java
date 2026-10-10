package com.foodrecipes.recipe_app.config;

import com.foodrecipes.recipe_app.domain.DuplicateRecipe;
import com.foodrecipes.recipe_app.domain.RecipeId;
import com.foodrecipes.recipe_app.domain.RecipeStatus;
import com.foodrecipes.recipe_app.persistence.RecipeJdbc;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.NullAndEmptySource;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.jdbc.core.JdbcTemplate;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;

// No @Transactional here on purpose: each count must see what was really committed.
@SpringBootTest
class RecipeRegistrationServiceTest {

    @Autowired
    private JdbcTemplate jdbc;

    @Autowired
    private RecipeRegistrationService service;

    @Autowired
    private RecipeJdbc recipes;

    @BeforeEach
    void cleanDatabase() throws IOException {
        jdbc.execute("DROP TABLE IF EXISTS recipe");
        jdbc.execute(Files.readString(Path.of("src/main/resources/db/schema.sql")));
    }

    @Test
    void secondStatementRollsBack() {
        assertThrows(DuplicateRecipe.class, () -> service.insertTwice("RC-1042"));
        assertEquals(0, recipes.count("RC-1042"));
    }

    @Test
    void secondRequestKeepsTheFirst() {
        service.register(RecipeId.newId(), "RC-1042", "Pancakes");
        assertThrows(DuplicateRecipe.class,
                () -> service.register(RecipeId.newId(), "RC-1042", "Pancakes again"));
        assertEquals(1, recipes.count("RC-1042"));
    }

    @Test
    void registeredRecipeStartsAsDraft() {
        service.register(RecipeId.newId(), "RC-7", "Manti");
        assertEquals(Optional.of(RecipeStatus.DRAFT), recipes.findStatus("RC-7"));
    }

    @ParameterizedTest
    @NullAndEmptySource
    @ValueSource(strings = " ")
    void blankBusinessKeyIsRejectedInJava(String businessKey) {
        assertThrows(IllegalArgumentException.class,
                () -> service.register(RecipeId.newId(), businessKey, "Manti"));
    }
}
