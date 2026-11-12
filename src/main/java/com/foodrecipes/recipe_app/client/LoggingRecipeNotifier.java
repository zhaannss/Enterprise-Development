package com.foodrecipes.recipe_app.client;

import com.foodrecipes.recipe_app.domain.RecipeId;
import com.foodrecipes.recipe_app.domain.RecipeNotifier;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

@Component
public class LoggingRecipeNotifier implements RecipeNotifier {

    private static final Logger log = LoggerFactory.getLogger(LoggingRecipeNotifier.class);

    private final DownstreamProperties downstream;

    public LoggingRecipeNotifier(DownstreamProperties downstream) {
        this.downstream = downstream;
    }

    @Override
    public void published(RecipeId id) {
        log.info("Recipe {} published (would notify {} within {})",
                id.value(), downstream.baseUrl(), downstream.timeout());
    }
}
