package com.foodrecipes.recipe_app.persistence;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.Optional;
import java.util.UUID;

public interface RecipeRepository extends JpaRepository<RecipeEntity, UUID> {

    long countByBusinessKey(String businessKey);

    Optional<RecipeEntity> findByBusinessKey(String businessKey);

    Page<RecipeEntity> findByStatus(com.foodrecipes.recipe_app.domain.RecipeStatus status, Pageable pageable);

    Page<RecipeEntity> findByStatusAndCategoryIgnoreCase(com.foodrecipes.recipe_app.domain.RecipeStatus status,
                                                          String category, Pageable pageable);

    Page<RecipeEntity> findByStatusAndTitleContainingIgnoreCase(com.foodrecipes.recipe_app.domain.RecipeStatus status,
                                                                String title, Pageable pageable);

    Page<RecipeEntity> findByAuthorEmail(String email, Pageable pageable);

    Page<RecipeEntity> findByAuthorUsername(String username, Pageable pageable);
}
