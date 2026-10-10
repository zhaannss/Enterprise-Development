package com.foodrecipes.recipe_app.persistence;

import com.foodrecipes.recipe_app.config.Application;
import com.foodrecipes.recipe_app.domain.RecipeId;
import com.foodrecipes.recipe_app.domain.RecipeStatus;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.jdbc.core.JdbcTemplate;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest(classes = Application.class)
class RecipeJdbcTest {

    private static final String RAW_INSERT =
            "INSERT INTO recipe (id, business_key, status, title) VALUES (?, ?, ?, ?)";

    @Autowired
    private JdbcTemplate jdbc;

    @Autowired
    private RecipeJdbc recipes;

    @BeforeEach
    void cleanDatabase() throws IOException {
        jdbc.execute("DROP TABLE IF EXISTS recipe");
        jdbc.execute(Files.readString(Path.of("src/main/resources/db/schema.sql")));
    }

    @Test
    void insertedRowIsCountedAndReadBack() {
        recipes.insert(RecipeId.newId(), "RC-1", RecipeStatus.MODERATION, "Plov");
        assertEquals(1, recipes.count("RC-1"));
        assertEquals(Optional.of(RecipeStatus.MODERATION), recipes.findStatus("RC-1"));
    }

    @Test
    void missingKeyCountsZero() {
        assertEquals(0, recipes.count("RC-404"));
        assertEquals(Optional.empty(), recipes.findStatus("RC-404"));
    }

    @Test
    void duplicateBusinessKeyIsRejectedByTheDatabase() {
        recipes.insert(RecipeId.newId(), "RC-2", RecipeStatus.DRAFT, "Beshbarmak");
        assertThrows(DuplicateKeyException.class,
                () -> recipes.insert(RecipeId.newId(), "RC-2", RecipeStatus.DRAFT, "Beshbarmak again"));
    }

    @Test
    void checkConstraintRejectsUnknownStatus() {
        assertThrows(DataIntegrityViolationException.class,
                () -> jdbc.update(RAW_INSERT, UUID.randomUUID(), "RC-3", "ARCHIVED", "Lagman"));
    }

    @Test
    void unknownStatusTextFromTheDatabaseThrows() {
        jdbc.execute("ALTER TABLE recipe DROP CONSTRAINT recipe_status_known");
        jdbc.update(RAW_INSERT, UUID.randomUUID(), "RC-4", "ARCHIVED", "Manti");
        assertThrows(IllegalArgumentException.class, () -> recipes.findStatus("RC-4"));
    }
}
