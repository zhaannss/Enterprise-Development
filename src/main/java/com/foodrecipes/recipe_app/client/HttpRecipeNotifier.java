package com.foodrecipes.recipe_app.client;

import com.foodrecipes.recipe_app.domain.DownstreamRejected;
import com.foodrecipes.recipe_app.domain.DownstreamUnavailable;
import com.foodrecipes.recipe_app.domain.RecipeId;
import com.foodrecipes.recipe_app.domain.RecipeNotifier;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestClientResponseException;

/**
 * Adapter for the {@link RecipeNotifier} port: one {@code POST /notifications} per publish, attempted once.
 * Spring's exception types stop here; the domain only sees {@link DownstreamUnavailable} or {@link DownstreamRejected}.
 */
@Component
public class HttpRecipeNotifier implements RecipeNotifier {

    static final String PATH = "/notifications";

    private final RestClient downstream;

    public HttpRecipeNotifier(RestClient downstream) {
        this.downstream = downstream;
    }

    @Override
    public void published(RecipeId id) {
        try {
            downstream.post()
                    .uri(PATH)
                    .contentType(MediaType.APPLICATION_JSON)
                    .body("{\"event\":\"RECIPE_PUBLISHED\",\"recipeId\":\"" + id.value() + "\"}")
                    .retrieve()
                    .toBodilessEntity();
        } catch (RestClientResponseException ex) {
            throw map(ex.getStatusCode().value());
        } catch (RestClientException ex) {
            // timeout and connection refused (ResourceAccessException) have no status
            throw new DownstreamUnavailable("downstream did not answer");
        }
    }

    static RuntimeException map(int status) {
        if (status == 429 || status >= 500) {
            return new DownstreamUnavailable("downstream " + status);
        }
        return new DownstreamRejected("downstream " + status);
    }
}
