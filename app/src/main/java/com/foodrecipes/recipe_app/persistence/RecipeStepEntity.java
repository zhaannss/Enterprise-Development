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
@Table(name = "recipe_step")
public class RecipeStepEntity {
    @Id
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "recipe_id", nullable = false)
    private RecipeEntity recipe;

    @Column(name = "step_number", nullable = false)
    private Integer stepNumber;

    @Column(nullable = false)
    private String instruction;

    @Column(name = "image_url")
    private String imageUrl;

    protected RecipeStepEntity() {}

    public RecipeStepEntity(UUID id, RecipeEntity recipe, int stepNumber, String instruction, String imageUrl) {
        this.id = id;
        this.recipe = recipe;
        this.stepNumber = stepNumber;
        this.instruction = instruction;
        this.imageUrl = imageUrl;
    }

    public UUID getId() { return id; }
    public RecipeEntity getRecipe() { return recipe; }
    public Integer getStepNumber() { return stepNumber; }
    public String getInstruction() { return instruction; }
    public String getImageUrl() { return imageUrl; }
}
