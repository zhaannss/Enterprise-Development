package com.foodrecipes.recipe_app.persistence;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface SavedRecipeRepository extends JpaRepository<SavedRecipeEntity, UUID> {
    boolean existsByUserIdAndRecipeId(UUID userId, UUID recipeId);
    Optional<SavedRecipeEntity> findByUserIdAndRecipeId(UUID userId, UUID recipeId);

    @Query("select s.recipe from SavedRecipeEntity s where s.user.id = :userId order by s.createdAt desc")
    List<RecipeEntity> findRecipesByUserId(@Param("userId") UUID userId);
}
