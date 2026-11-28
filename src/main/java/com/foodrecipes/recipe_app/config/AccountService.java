package com.foodrecipes.recipe_app.config;

import com.foodrecipes.recipe_app.domain.AccountRole;
import com.foodrecipes.recipe_app.domain.DuplicateEmail;
import com.foodrecipes.recipe_app.domain.DuplicateUsername;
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

/** Creates accounts (username + email) in the app_user table. Passwords are BCrypt-hashed first. */
@Service
public class AccountService {

    private static final Logger log = LoggerFactory.getLogger(AccountService.class);

    private final UserAccountRepository users;
    private final PasswordEncoder encoder;

    public AccountService(UserAccountRepository users, PasswordEncoder encoder) {
        this.users = users;
        this.encoder = encoder;
    }

    /** "  Aigerim@Mail.KZ " and "aigerim@mail.kz" are the same email. */
    public static String normalizeEmail(String email) {
        return email == null ? null : email.trim().toLowerCase(Locale.ROOT);
    }

    /** Public sign-up. The role is always JUNIOR; the caller cannot choose it. */
    @Transactional
    public UserAccountEntity register(String username, String email, String rawPassword) {
        String name = username.trim();
        String mail = normalizeEmail(email);
        if (users.existsByUsername(name)) {
            throw new DuplicateUsername(name);
        }
        if (users.existsByEmail(mail)) {
            throw new DuplicateEmail(mail);
        }
        UserAccountEntity account = new UserAccountEntity(UUID.randomUUID(), name, mail,
                encoder.encode(rawPassword), AccountRole.JUNIOR);
        try {
            users.saveAndFlush(account);
        } catch (DataIntegrityViolationException ex) {
            // two sign-ups at the same moment: the UNIQUE constraints decide
            throw users.existsByUsername(name) ? new DuplicateUsername(name) : new DuplicateEmail(mail);
        }
        log.info("registered user {} as {}", name, AccountRole.JUNIOR);
        return account;
    }

    /** Creates the account only if it is missing. Used to seed the dev users. */
    @Transactional
    public void ensureExists(String username, String email, String rawPassword, AccountRole role) {
        if (!users.existsByUsername(username)) {
            users.saveAndFlush(new UserAccountEntity(UUID.randomUUID(), username, normalizeEmail(email),
                    encoder.encode(rawPassword), role));
            log.info("seeded dev user {} as {}", username, role);
        }
    }
}
