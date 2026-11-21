package com.foodrecipes.recipe_app.handler;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import org.springframework.http.MediaType;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

/** Who the filter says is calling. Name and authorities come from the token, never from the request body. */
@RestController
public class MeController {

    @GetMapping(path = "/api/me", produces = MediaType.APPLICATION_JSON_VALUE)
    @Operation(summary = "The username and authorities from the token")
    @ApiResponse(responseCode = "200", description = "Caller")
    @ApiResponse(responseCode = "401", description = "UNAUTHENTICATED, valid token required",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    public MeResponse me(Authentication authentication) {
        return new MeResponse(authentication.getName(),
                authentication.getAuthorities().stream()
                        .map(GrantedAuthority::getAuthority)
                        // Spring Security 7 adds FACTOR_* markers (how the caller authenticated); they are not roles from the token
                        .filter(authority -> !authority.startsWith("FACTOR_"))
                        .sorted()
                        .toList());
    }
}
