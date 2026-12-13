package com.foodrecipes.recipe_app.config;

import com.foodrecipes.recipe_app.security.RestAccessDeniedHandler;
import com.foodrecipes.recipe_app.security.RestAuthenticationEntryPoint;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.ProviderManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.factory.PasswordEncoderFactories;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationConverter;
import org.springframework.security.oauth2.server.resource.authentication.JwtGrantedAuthoritiesConverter;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import java.util.Arrays;
import java.util.List;

/**
 * The filter chain. The order is the order of the README rules table; the first match wins.
 * Bearer token only: no form login, no HTTP Basic, no session, no CSRF cookie.
 */
@Configuration
public class SecurityConfig {

    static final String JUNIOR = "JUNIOR";
    static final String SENIOR = "SENIOR";

    @Bean
    SecurityFilterChain securityFilterChain(HttpSecurity http,
                                            JwtAuthenticationConverter jwtAuthenticationConverter) throws Exception {
        var entryPoint = new RestAuthenticationEntryPoint();
        var accessDenied = new RestAccessDeniedHandler();

        http
                .csrf(AbstractHttpConfigurer::disable)
                .formLogin(AbstractHttpConfigurer::disable)
                .httpBasic(AbstractHttpConfigurer::disable)
                .logout(AbstractHttpConfigurer::disable)
                .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth
                        // 1. login is the only call that sees a password
                        .requestMatchers(HttpMethod.POST, "/api/v1/auth/login").permitAll()
                        // 1b. sign-up: open, creates a JUNIOR account in the database
                        .requestMatchers(HttpMethod.POST, "/api/v1/auth/register").permitAll()
                        // 2. health
                        .requestMatchers(HttpMethod.GET, "/actuator/health", "/actuator/health/**").permitAll()
                        // 2b. info stays closed (Lab 5). Every other actuator path (env, metrics, heapdump, ...) is not
                        // exposed (exposure.include is health,info), so it falls through to Spring's 404.
                        .requestMatchers("/actuator/info").denyAll()
                        .requestMatchers("/actuator/**").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/v1/recipes/my").hasAnyRole(JUNIOR, SENIOR)
                        .requestMatchers(HttpMethod.GET, "/api/v1/recipes/pending").hasRole(SENIOR)
                        .requestMatchers(HttpMethod.GET, "/api/v1/recipes", "/api/v1/recipes/*").permitAll()
                        // 3. the static auth page: exact files only, so /api is never opened by accident
                        .requestMatchers(HttpMethod.GET, "/", "/index.html", "/styles.css", "/app.js").permitAll()
                        // 4. springdoc
                        .requestMatchers("/swagger-ui.html", "/swagger-ui/**",
                                "/v3/api-docs", "/v3/api-docs/**").permitAll()
                        // 5. the locked verb is narrower than /api/v1/**, so it goes first
                        .requestMatchers(HttpMethod.POST, "/api/v1/recipes/*/approve").hasRole(SENIOR)
                        // 6. everything else in the API: both roles
                        .requestMatchers("/api/v1/**", "/api/me").hasAnyRole(JUNIOR, SENIOR)
                        // 7. nothing else is open
                        .anyRequest().denyAll())
                .oauth2ResourceServer(oauth2 -> oauth2
                        .jwt(jwt -> jwt.jwtAuthenticationConverter(jwtAuthenticationConverter))
                        .authenticationEntryPoint(entryPoint)
                        .accessDeniedHandler(accessDenied))
                .exceptionHandling(ex -> ex
                        .authenticationEntryPoint(entryPoint)
                        .accessDeniedHandler(accessDenied));
        return http.build();
    }

    /** Roles live in the {@code roles} claim; {@code hasRole("SENIOR")} looks for {@code ROLE_SENIOR}. */
    @Bean
    JwtAuthenticationConverter jwtAuthenticationConverter() {
        JwtGrantedAuthoritiesConverter authorities = new JwtGrantedAuthoritiesConverter();
        authorities.setAuthoritiesClaimName("roles");
        authorities.setAuthorityPrefix("ROLE_");
        JwtAuthenticationConverter converter = new JwtAuthenticationConverter();
        converter.setJwtGrantedAuthoritiesConverter(authorities);
        return converter;
    }

    @Bean
    CorsConfigurationSource corsConfigurationSource(@Value("${app.cors.allowed-origins:}") String allowedOrigins) {
        CorsConfiguration cors = new CorsConfiguration();
        cors.setAllowedOrigins(Arrays.stream(allowedOrigins.split(","))
                .map(String::trim)
                .filter(origin -> !origin.isEmpty())
                .toList());
        cors.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        cors.setAllowedHeaders(List.of("Authorization", "Content-Type", "Accept"));
        cors.setExposedHeaders(List.of("Location"));
        cors.setMaxAge(3600L);
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/api/**", cors);
        return source;
    }

    @Bean
    PasswordEncoder passwordEncoder() {
        return PasswordEncoderFactories.createDelegatingPasswordEncoder();
    }

    /**
     * Checks the name and the BCrypt hash at login. Dev supplies two in-memory users;
     * without a {@code UserDetailsService} (prod, until accounts get a table) nobody can log in.
     */
    @Bean
    AuthenticationManager authenticationManager(ObjectProvider<UserDetailsService> users, PasswordEncoder encoder) {
        UserDetailsService service = users.getIfAvailable(InMemoryUserDetailsManager::new);
        DaoAuthenticationProvider provider = new DaoAuthenticationProvider(service);
        provider.setPasswordEncoder(encoder);
        return new ProviderManager(provider);
    }
}
