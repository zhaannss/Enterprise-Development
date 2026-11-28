package com.foodrecipes.recipe_app.security;

import com.foodrecipes.recipe_app.config.AccountService;
import com.foodrecipes.recipe_app.persistence.UserAccountRepository;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Login looks users up by email in the app_user table. The AuthenticationManager in SecurityConfig
 * picks this bean up and compares the typed password with the stored BCrypt hash.
 * Spring calls the login name "username"; for us it is the email.
 */
@Service
public class DatabaseUserDetailsService implements UserDetailsService {

    private final UserAccountRepository users;

    public DatabaseUserDetailsService(UserAccountRepository users) {
        this.users = users;
    }

    @Override
    @Transactional(readOnly = true)
    public UserDetails loadUserByUsername(String email) {
        return users.findByEmail(AccountService.normalize(email))
                .map(u -> User.withUsername(u.getEmail())
                        .password(u.getPasswordHash())
                        .roles(u.getRole().name())
                        .build())
                // the message never reaches the client: login always answers "bad email or password"
                .orElseThrow(() -> new UsernameNotFoundException("no such user"));
    }
}
