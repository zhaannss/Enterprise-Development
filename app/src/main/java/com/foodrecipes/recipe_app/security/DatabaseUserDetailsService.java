package com.foodrecipes.recipe_app.security;

import com.foodrecipes.recipe_app.config.AccountService;
import com.foodrecipes.recipe_app.persistence.UserAccountEntity;
import com.foodrecipes.recipe_app.persistence.UserAccountRepository;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

/**
 * Login looks the user up in the app_user table by username OR email
 * (a value with '@' is an email, usernames never contain '@').
 * The account's username is what goes into the token, so the email never does.
 * The AuthenticationManager in SecurityConfig then compares the password with the BCrypt hash.
 */
@Service
public class DatabaseUserDetailsService implements UserDetailsService {

    private final UserAccountRepository users;

    public DatabaseUserDetailsService(UserAccountRepository users) {
        this.users = users;
    }

    @Override
    @Transactional(readOnly = true)
    public UserDetails loadUserByUsername(String login) {
        String value = login == null ? "" : login.trim();
        Optional<UserAccountEntity> account = value.contains("@")
                ? users.findByEmail(AccountService.normalizeEmail(value))
                : users.findByUsername(value);
        return account
                .map(u -> User.withUsername(u.getUsername())
                        .password(u.getPasswordHash())
                        .roles(u.getRole().name())
                        .build())
                // the message never reaches the client: login always answers "bad username or password"
                .orElseThrow(() -> new UsernameNotFoundException("no such user"));
    }
}
