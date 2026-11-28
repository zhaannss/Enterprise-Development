package com.foodrecipes.recipe_app.config;

import com.foodrecipes.recipe_app.domain.AccountRole;
import com.foodrecipes.recipe_app.domain.DuplicateEmail;
import com.foodrecipes.recipe_app.persistence.UserAccountEntity;
import com.foodrecipes.recipe_app.persistence.UserAccountRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;
import java.util.UUID;

/** Creates accounts in the app_user table. Passwords are BCrypt-hashed before they reach the database. */
@Service
public class AccountService {

    private static final Logger log = LoggerFactory.getLogger(AccountService.class);

    private final UserAccountRepository users;
    private final PasswordEncoder encoder;

    public AccountService(UserAccountRepository users, PasswordEncoder encoder) {
        this.users = users;
        this.encoder = encoder;
    }

    /** "  Aigerim@Mail.KZ " and "aigerim@mail.kz" are the same account. */
    public static String normalize(String email) {
        return email == null ? null : email.trim().toLowerCase(Locale.ROOT);
    }

    /** Public sign-up. The role is always JUNIOR; the caller cannot choose it. Returns the stored email. */
    @Transactional
    public String register(String email, String rawPassword) {
        String normalized = normalize(email);
        if (users.existsByEmail(normalized)) {
            throw new DuplicateEmail(normalized);
        }
        try {
            users.saveAndFlush(new UserAccountEntity(UUID.randomUUID(), normalized,
                    encoder.encode(rawPassword), AccountRole.JUNIOR));
        } catch (DataIntegrityViolationException ex) {
            // two sign-ups with the same email at the same moment: the UNIQUE constraint decides
            throw new DuplicateEmail(normalized);
        }
        log.info("registered a new {} account", AccountRole.JUNIOR);
        return normalized;
    }

    /** Creates the account only if it is missing. Used to seed the dev users. */
    @Transactional
    public void ensureExists(String email, String rawPassword, AccountRole role) {
        String normalized = normalize(email);
        if (!users.existsByEmail(normalized)) {
            users.saveAndFlush(new UserAccountEntity(UUID.randomUUID(), normalized, encoder.encode(rawPassword), role));
            log.info("seeded dev user {} as {}", normalized, role);
        }
    }
}
