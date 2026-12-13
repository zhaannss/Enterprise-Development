package com.foodrecipes.recipe_app.client;

import com.foodrecipes.recipe_app.correlation.Correlation;
import org.slf4j.MDC;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.web.client.RestClient;

/** Builds the one outbound client from {@link DownstreamProperties}: base URL and one timeout for connect and read. */
@Configuration
public class DownstreamClientConfig {

    /** The injected builder is the one Boot observes, so the call is timed by Micrometer. */
    @Bean
    RestClient downstreamRestClient(RestClient.Builder builder, DownstreamProperties props) {
        return downstream(builder, props);
    }

    /** Plain static factory so the timeout test can call it with {@code RestClient.builder()} and no Spring. */
    static RestClient downstream(RestClient.Builder builder, DownstreamProperties props) {
        var factory = new SimpleClientHttpRequestFactory();
        factory.setConnectTimeout(props.timeout());
        factory.setReadTimeout(props.timeout());
        return builder
                .baseUrl(props.baseUrl().toString())
                .requestFactory(factory)
                .requestInterceptor((req, body, exec) -> {
                    String id = MDC.get(Correlation.MDC_KEY);
                    if (id != null) {
                        req.getHeaders().set(Correlation.HEADER, id);
                    }
                    return exec.execute(req, body);
                })
                .build();
    }
}
