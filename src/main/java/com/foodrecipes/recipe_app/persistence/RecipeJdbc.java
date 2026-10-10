package com.foodrecipes.recipe_app.persistence;

import com.foodrecipes.recipe_app.domain.RecipeId;
import com.foodrecipes.recipe_app.domain.RecipeStatus;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public class RecipeJdbc {

    private final JdbcTemplate jdbc;

    public RecipeJdbc(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    public void insert(RecipeId id, String businessKey, RecipeStatus status, String title) {
        jdbc.update("""
                INSERT INTO recipe (id, business_key, status, title)
                VALUES (?, ?, ?, ?)
                """, UUID.fromString(id.value()), businessKey, status.name(), title);
    }

    public int count(String businessKey) {
        Integer n = jdbc.queryForObject(
                "SELECT count(*) FROM recipe WHERE business_key = ?",
                Integer.class,
                businessKey);
        return n == null ? 0 : n;
    }

    public Optional<RecipeStatus> findStatus(String businessKey) {
        List<String> rows = jdbc.queryForList(
                "SELECT status FROM recipe WHERE business_key = ?",
                String.class,
                businessKey);
        return rows.stream().findFirst().map(RecipeStatus::valueOf);
    }
}
