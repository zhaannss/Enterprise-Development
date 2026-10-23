package com.foodrecipes.recipe_app.persistence;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface RecipeRepository extends JpaRepository<RecipeEntity, UUID> {

    long countByBusinessKey(String businessKey);

    Optional<RecipeEntity> findByBusinessKey(String businessKey);
}
