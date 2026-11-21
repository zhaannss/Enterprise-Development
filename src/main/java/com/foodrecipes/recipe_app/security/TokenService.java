package com.foodrecipes.recipe_app.security;

import java.time.Instant;
import java.util.List;

import com.nimbusds.jose.jwk.source.ImmutableSecret;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.security.oauth2.jwt.NimbusJwtEncoder;
import org.springframework.stereotype.Service;

/** Signs the HS256 access token. Claims: iss, sub, iat, exp, roles (no ROLE_ prefix). No password, no personal data. */
@Service
public class TokenService {

    /** 15 minutes. */
    public static final long TTL_SECONDS = 900L;

    private final JwtEncoder encoder;
    private final String issuer;

    public TokenService(JwtProperties properties) {
        this.encoder = new NimbusJwtEncoder(new ImmutableSecret<>(properties.key()));
        this.issuer = properties.issuer();
    }

    public String createToken(Authentication auth) {
        Instant now = Instant.now();
        // only roles: Spring Security 7 also adds FACTOR_PASSWORD at login, which is not a role
        List<String> roles = auth.getAuthorities().stream()
                .map(a -> a.getAuthority())
                .filter(a -> a.startsWith("ROLE_"))
                .map(a -> a.substring("ROLE_".length()))
                .sorted()
                .toList();
        JwtClaimsSet claims = JwtClaimsSet.builder()
                .issuer(issuer)
                .subject(auth.getName())
                .issuedAt(now)
                .expiresAt(now.plusSeconds(TTL_SECONDS))
                .claim("roles", roles)
                .build();
        JwsHeader header = JwsHeader.with(MacAlgorithm.HS256).build();
        return encoder.encode(JwtEncoderParameters.from(header, claims)).getTokenValue();
    }
}
