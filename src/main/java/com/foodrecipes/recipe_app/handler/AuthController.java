package com.foodrecipes.recipe_app.handler;

import com.foodrecipes.recipe_app.config.AccountService;
import com.foodrecipes.recipe_app.domain.AccountRole;
import com.foodrecipes.recipe_app.security.TokenService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;


@RestController
@RequestMapping(path = "/api/v1/auth", produces = MediaType.APPLICATION_JSON_VALUE)
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final TokenService tokens;
    private final AccountService accounts;

    public AuthController(AuthenticationManager authenticationManager, TokenService tokens, AccountService accounts) {
        this.authenticationManager = authenticationManager;
        this.tokens = tokens;
        this.accounts = accounts;
    }

    @PostMapping(path = "/login", consumes = MediaType.APPLICATION_JSON_VALUE)
    @Operation(summary = "Log in and get a 15-minute Bearer token")
    @ApiResponse(responseCode = "200", description = "Token issued")
    @ApiResponse(responseCode = "400", description = "VALIDATION",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    @ApiResponse(responseCode = "401", description = "UNAUTHENTICATED, bad email or password",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    public LoginResponse login(@Valid @RequestBody LoginRequest request) {
        Authentication auth = authenticationManager.authenticate(
                UsernamePasswordAuthenticationToken.unauthenticated(request.email(), request.password()));
        return LoginResponse.bearer(tokens.createToken(auth), TokenService.TTL_SECONDS);
    }

    @PostMapping(path = "/register", consumes = MediaType.APPLICATION_JSON_VALUE)
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Create an account (always JUNIOR), stored in the database with a BCrypt hash")
    @ApiResponse(responseCode = "201", description = "Account created; log in with POST /api/v1/auth/login")
    @ApiResponse(responseCode = "400", description = "VALIDATION",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    @ApiResponse(responseCode = "409", description = "DUPLICATE, email already registered",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    public RegisterResponse register(@Valid @RequestBody RegisterRequest request) {
        String email = accounts.register(request.email(), request.password());
        return new RegisterResponse(email, AccountRole.JUNIOR.name());
    }
}
