package com.foodrecipes.recipe_app.persistence;

import org.springframework.boot.persistence.autoconfigure.EntityScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@Configuration
@EntityScan(basePackageClasses = RecipeEntity.class)
@EnableJpaRepositories(basePackageClasses = RecipeRepository.class)
public class JpaConfig {
}
