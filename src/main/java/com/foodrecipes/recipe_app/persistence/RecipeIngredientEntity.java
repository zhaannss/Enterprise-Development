package com.foodrecipes.recipe_app.persistence;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

import java.util.UUID;

@Entity
@Table(name = "recipe_ingredient")
public class RecipeIngredientEntity {
    @Id
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "recipe_id", nullable = false)
    private RecipeEntity recipe;

    @Column(nullable = false)
    private String name;

    private String quantity;
    private String unit;
    private Integer position;

    protected RecipeIngredientEntity() {}

    public RecipeIngredientEntity(UUID id, RecipeEntity recipe, String name, String quantity, String unit, int position) {
        this.id = id;
        this.recipe = recipe;
        this.name = name;
        this.quantity = quantity;
        this.unit = unit;
        this.position = position;
    }

    public UUID getId() { return id; }
    public RecipeEntity getRecipe() { return recipe; }
    public String getName() { return name; }
    public String getQuantity() { return quantity; }
    public String getUnit() { return unit; }
    public Integer getPosition() { return position; }
}
