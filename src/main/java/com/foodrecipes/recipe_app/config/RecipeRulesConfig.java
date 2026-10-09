package com.foodrecipes.recipe_app.config;

import com.foodrecipes.recipe_app.domain.RecipePolicy;
import com.foodrecipes.recipe_app.domain.RejectedStopRule;
import com.foodrecipes.recipe_app.domain.Rule;
import com.foodrecipes.recipe_app.domain.TransitionRule;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RecipeRulesConfig {

    @Bean
    RecipePolicy recipePolicy() {
        return new RecipePolicy();
    }

    @Bean
    Rule recipeRules(RecipePolicy policy) {
        TransitionRule transitionRule = new TransitionRule(policy);
        RejectedStopRule rejectedStopRule = new RejectedStopRule();
        return (from, to) -> {
            rejectedStopRule.check(from, to);
            transitionRule.check(from, to);
        };
    }
}
