package com.foodrecipes.recipe_app.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;

/** Two classroom users for the laptop only. Passwords are stored as BCrypt hashes, never in plain text. */
@Configuration
@Profile("dev")
public class DevSecurityConfig {

    @Bean
    public UserDetailsService users(PasswordEncoder encoder) {
        var junior = User.builder()
                .username("junior")
                .password(encoder.encode("juniorPass123"))
                .roles("JUNIOR")
                .build();
        var senior = User.builder()
                .username("senior")
                .password(encoder.encode("seniorPass123"))
                .roles("SENIOR")
                .build();
        return new InMemoryUserDetailsManager(junior, senior);
    }
}
