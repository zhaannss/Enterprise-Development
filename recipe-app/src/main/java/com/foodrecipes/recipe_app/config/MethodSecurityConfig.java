package com.foodrecipes.recipe_app.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;

/** Turns on {@code @PreAuthorize} for the application services. Kept apart so web slices do not proxy mocks. */
@Configuration
@EnableMethodSecurity
public class MethodSecurityConfig {
}
