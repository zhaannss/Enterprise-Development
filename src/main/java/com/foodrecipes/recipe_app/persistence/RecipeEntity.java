package com.foodrecipes.recipe_app.persistence;

import com.foodrecipes.recipe_app.domain.RecipeId;
import com.foodrecipes.recipe_app.domain.RecipeStatus;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.FetchType;
import jakarta.persistence.OneToMany;
import jakarta.persistence.CascadeType;
import jakarta.persistence.OrderBy;

import java.time.Instant;
import java.util.UUID;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "recipe")
public class RecipeEntity {

    @Id
    private UUID id;

    @Column(name = "business_key", nullable = false, unique = true)
    private String businessKey;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private RecipeStatus status;

    @Column(nullable = false)
    private String title;

    @Column(name = "created_at", insertable = false, updatable = false)
    private Instant createdAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "author_id")
    private UserAccountEntity author;

    @Column(columnDefinition = "text")
    private String description;

    private String category;

    @Column(name = "main_image_url")
    private String mainImageUrl;

    @Column(name = "preparation_time")
    private String preparationTime;

    @Column(name = "cooking_time")
    private String cookingTime;

    private Integer servings;

    private String difficulty;

    @OneToMany(mappedBy = "recipe", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("position ASC")
    private List<RecipeIngredientEntity> ingredients = new ArrayList<>();

    @OneToMany(mappedBy = "recipe", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("stepNumber ASC")
    private List<RecipeStepEntity> steps = new ArrayList<>();

    protected RecipeEntity() {
    }

    public RecipeEntity(RecipeId id, String businessKey, RecipeStatus status, String title) {
        this.id = UUID.fromString(id.value());
        this.businessKey = businessKey;
        this.status = status;
        this.title = title;
    }

    /** Called only after the domain rules allowed the move. */
    public void changeStatus(RecipeStatus next) {
        if (next == null) {
            throw new IllegalArgumentException("Status cannot be null");
        }
        this.status = next;
    }

    public UUID getId() {
        return id;
    }

    public String getBusinessKey() {
        return businessKey;
    }

    public RecipeStatus getStatus() {
        return status;
    }

    public String getTitle() {
        return title;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public UserAccountEntity getAuthor() { return author; }
    public String getDescription() { return description; }
    public String getCategory() { return category; }
    public String getMainImageUrl() { return mainImageUrl; }
    public String getPreparationTime() { return preparationTime; }
    public String getCookingTime() { return cookingTime; }
    public Integer getServings() { return servings; }
    public String getDifficulty() { return difficulty; }
    public List<RecipeIngredientEntity> getIngredients() { return ingredients; }
    public List<RecipeStepEntity> getSteps() { return steps; }

    public void setDetails(UserAccountEntity author, String description, String category, String mainImageUrl,
                           String preparationTime, String cookingTime, Integer servings, String difficulty) {
        this.author = author;
        this.description = description;
        this.category = category;
        this.mainImageUrl = mainImageUrl;
        this.preparationTime = preparationTime;
        this.cookingTime = cookingTime;
        this.servings = servings;
        this.difficulty = difficulty;
    }

    public void replaceIngredients(List<RecipeIngredientEntity> next) {
        ingredients.clear();
        for (RecipeIngredientEntity ingredient : next) {
            ingredients.add(ingredient);
        }
    }

    public void replaceSteps(List<RecipeStepEntity> next) {
        steps.clear();
        for (RecipeStepEntity step : next) {
            steps.add(step);
        }
    }
}
