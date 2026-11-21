package com.foodrecipes.recipe_app.security;

import com.foodrecipes.recipe_app.config.JwtConfig;
import org.junit.jupiter.api.Test;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtValidationException;

import java.time.Duration;
import java.time.Instant;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

/** No web layer: issue a token, then read it back with a decoder that has the same secret. */
class TokenServiceTest {

    private static final String SECRET = "unit-test-secret-with-more-than-32-bytes!!";

    private final JwtProperties props = new JwtProperties(SECRET, "recipe-app");
    private final TokenService tokens = new TokenService(props);
    private final JwtDecoder decoder = new JwtConfig().jwtDecoder(props);
    private final Authentication senior = UsernamePasswordAuthenticationToken.authenticated(
            "olga", null, List.of(new SimpleGrantedAuthority("ROLE_SENIOR")));

    @Test
    void issuedTokenDecodesWithTheSameSecret() {
        Jwt jwt = decoder.decode(tokens.createToken(senior));

        assertEquals("olga", jwt.getSubject());
        assertEquals(List.of("SENIOR"), jwt.getClaimAsStringList("roles"));
        assertEquals("recipe-app", jwt.getClaimAsString("iss"));
        assertTrue(jwt.getExpiresAt().isAfter(Instant.now()));
        assertEquals(Duration.ofMinutes(15), Duration.between(jwt.getIssuedAt(), jwt.getExpiresAt()));
        assertEquals("HS256", jwt.getHeaders().get("alg"));
    }

    @Test
    void tokenCarriesNoPassword() {
        String payload = new String(java.util.Base64.getUrlDecoder().decode(tokens.createToken(senior).split("\\.")[1]));
        assertFalse(payload.toLowerCase().contains("password"));
    }

    @Test
    void tokenSignedWithAnotherSecretIsRejected() {
        String other = new TokenService(new JwtProperties("another-secret-with-more-than-32-bytes!!", "recipe-app"))
                .createToken(senior);
        assertThrows(RuntimeException.class, () -> decoder.decode(other));
    }

    @Test
    void tokenFromAnotherProductIsRejected() {
        String foreign = new TokenService(new JwtProperties(SECRET, "helpdesk")).createToken(senior);
        assertThrows(JwtValidationException.class, () -> decoder.decode(foreign));
    }

    @Test
    void shortSecretFailsAtStartup() {
        assertThrows(IllegalArgumentException.class, () -> new JwtProperties("secret", "recipe-app"));
    }
}
