package com.foodrecipes.recipe_app.handler;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

/** Sign-up body. There is no role field: a JSON "role" is ignored and the account is JUNIOR. */
public record RegisterRequest(
        @Schema(example = "aigerim", requiredMode = Schema.RequiredMode.REQUIRED)
        @NotBlank
        @Size(min = 3, max = 32)
        @Pattern(regexp = "[A-Za-z0-9._-]+", message = "may contain only letters, digits, '.', '_' and '-'")
        String username,

        @Schema(example = "aigerim@mail.kz", format = "email", requiredMode = Schema.RequiredMode.REQUIRED)
        @NotBlank
        @Email(regexp = "[^@\\s]+@[^@\\s]+\\.[^@\\s]+", message = "must be a valid email address")
        @Size(max = 254)
        String email,

        // BCrypt only reads the first 72 bytes, so longer passwords are refused
        @Schema(format = "password", minLength = 8, maxLength = 72, requiredMode = Schema.RequiredMode.REQUIRED)
        @NotBlank
        @Size(min = 8, max = 72)
        String password
) {

    /** Runs before validation, so " a@b.kz " is checked and stored as "a@b.kz". */
    public RegisterRequest {
        username = username == null ? null : username.trim();
        email = email == null ? null : email.trim();
    }

    @Override
    public String toString() {
        return "RegisterRequest[username=" + username + ", email=" + email + ", password=***]";
    }
}
