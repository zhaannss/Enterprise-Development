package com.foodrecipes.recipe_app.persistence;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "saved_recipe")
public class SavedRecipeEntity {
    @Id
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private UserAccountEntity user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "recipe_id", nullable = false)
    private RecipeEntity recipe;

    @Column(name = "created_at", insertable = false, updatable = false)
    private Instant createdAt;

    protected SavedRecipeEntity() {}

    public SavedRecipeEntity(UUID id, UserAccountEntity user, RecipeEntity recipe) {
        this.id = id;
        this.user = user;
        this.recipe = recipe;
    }

    public UUID getId() { return id; }
    public UserAccountEntity getUser() { return user; }
    public RecipeEntity getRecipe() { return recipe; }
    public Instant getCreatedAt() { return createdAt; }
}
