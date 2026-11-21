package com.foodrecipes.recipe_app.persistence;

import com.foodrecipes.recipe_app.domain.RecipeId;
import com.foodrecipes.recipe_app.domain.RecipeStatus;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.Instant;
import java.util.UUID;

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
}
