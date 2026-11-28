package com.foodrecipes.recipe_app.config;

import com.foodrecipes.recipe_app.domain.AccountRole;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;

/**
 * Two classroom users for the laptop only. On startup they are written to the app_user table
 * (if missing) as BCrypt hashes, so the page's dev logins keep working. Prod seeds nobody.
 */
@Configuration
@Profile("dev")
public class DevSecurityConfig {

    @Bean
    ApplicationRunner seedDevUsers(AccountService accounts) {
        return args -> {
            accounts.ensureExists("junior@recipe.app", "juniorPass123", AccountRole.JUNIOR);
            accounts.ensureExists("senior@recipe.app", "seniorPass123", AccountRole.SENIOR);
        };
    }
}
