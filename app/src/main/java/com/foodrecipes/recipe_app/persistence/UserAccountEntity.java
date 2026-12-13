package com.foodrecipes.recipe_app.persistence;

import com.foodrecipes.recipe_app.domain.AccountRole;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "app_user")
public class UserAccountEntity {

    @Id
    private UUID id;

    /** The name that goes into the token ("sub") and that /api/me shows. Never contains '@'. */
    @Column(nullable = false, unique = true)
    private String username;

    /** A second way to sign in. Always lower case. Never put into the token. */
    @Column(nullable = false, unique = true)
    private String email;

    /** BCrypt hash with its {bcrypt} prefix, never the raw password. */
    @Column(name = "password_hash", nullable = false)
    private String passwordHash;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private AccountRole role;

    @Column(name = "created_at", insertable = false, updatable = false)
    private Instant createdAt;

    protected UserAccountEntity() {
    }

    public UserAccountEntity(UUID id, String username, String email, String passwordHash, AccountRole role) {
        this.id = id;
        this.username = username;
        this.email = email;
        this.passwordHash = passwordHash;
        this.role = role;
    }

    public UUID getId() {
        return id;
    }

    public String getUsername() {
        return username;
    }

    public String getEmail() {
        return email;
    }

    public String getPasswordHash() {
        return passwordHash;
    }

    public AccountRole getRole() {
        return role;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }
}
