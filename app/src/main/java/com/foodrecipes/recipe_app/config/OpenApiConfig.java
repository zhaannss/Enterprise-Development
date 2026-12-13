package com.foodrecipes.recipe_app.config;

import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import org.springdoc.core.customizers.OpenApiCustomizer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    static final String BEARER = "bearer";
    static final String OPEN_PREFIX = "/api/v1/auth/";

    @Bean
    OpenAPI recipeApi() {
        return new OpenAPI()
                .info(new Info()
                        .title("Recipe Moderation API")
                        .version("v1")
                        .description("Recipes move DRAFT -> MODERATION -> PUBLISHED. Only SENIOR may approve. "
                                + "Every error body is {code, message, correlationId}."))
                .components(new Components().addSecuritySchemes(BEARER, new SecurityScheme()
                        .type(SecurityScheme.Type.HTTP)
                        .scheme("bearer")
                        .bearerFormat("JWT")));
    }

    @Bean
    OpenApiCustomizer bearerOnProtectedPaths() {
        return api -> {
            if (api.getPaths() == null) {
                return;
            }
            api.getPaths().forEach((path, item) -> {
                if (!path.startsWith(OPEN_PREFIX)) {
                    item.readOperations().forEach(op -> op.addSecurityItem(new SecurityRequirement().addList(BEARER)));
                }
            });
        };
    }
}
