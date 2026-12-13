package com.foodrecipes.recipe_app.handler;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;

/** The login field is "username" (as the lab requires); it also accepts the account's email. */
public record LoginRequest(
        @Schema(example = "junior", description = "username or email", requiredMode = Schema.RequiredMode.REQUIRED)
        @NotBlank
        String username,

        @Schema(format = "password", requiredMode = Schema.RequiredMode.REQUIRED)
        @NotBlank
        String password
) {

    public LoginRequest {
        username = username == null ? null : username.trim();
    }

    /** The password never reaches a log line. */
    @Override
    public String toString() {
        return "LoginRequest[username=" + username + ", password=***]";
    }
}
