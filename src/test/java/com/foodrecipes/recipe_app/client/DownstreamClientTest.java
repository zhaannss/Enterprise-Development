package com.foodrecipes.recipe_app.client;

import com.foodrecipes.recipe_app.domain.DownstreamRejected;
import com.foodrecipes.recipe_app.domain.DownstreamUnavailable;
import com.foodrecipes.recipe_app.domain.RecipeId;
import com.sun.net.httpserver.HttpServer;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.slf4j.MDC;
import org.springframework.web.client.RestClient;

import java.io.IOException;
import java.net.InetSocketAddress;
import java.net.URI;
import java.time.Duration;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicReference;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** Real sockets on 127.0.0.1 (JDK HttpServer). No Spring context, no PostgreSQL. */
class DownstreamClientTest {

    private HttpServer server;

    @AfterEach
    void stopServer() {
        MDC.clear();
        if (server != null) {
            server.stop(0);
        }
    }

    private HttpRecipeNotifier notifierFor(HttpServer started, Duration timeout) {
        URI base = URI.create("http://127.0.0.1:" + started.getAddress().getPort());
        RestClient client = DownstreamClientConfig.downstream(RestClient.builder(),
                new DownstreamProperties(base, timeout));
        return new HttpRecipeNotifier(client);
    }

    private HttpServer answering(int status, AtomicInteger calls, AtomicReference<String> correlation) throws IOException {
        server = HttpServer.create(new InetSocketAddress("127.0.0.1", 0), 0);
        server.createContext("/notifications", ex -> {
            calls.incrementAndGet();
            correlation.set(ex.getRequestHeaders().getFirst("X-Correlation-Id"));
            ex.getRequestBody().readAllBytes();
            ex.sendResponseHeaders(status, -1);
            ex.close();
        });
        server.start();
        return server;
    }

    @Test
    void aSlowDownstreamIsGivenUpAfterTheClientTimeout() throws Exception {
        AtomicInteger calls = new AtomicInteger();
        server = HttpServer.create(new InetSocketAddress("127.0.0.1", 0), 0);
        server.createContext("/notifications", ex -> {
            calls.incrementAndGet();
            try {
                Thread.sleep(1000);
                ex.sendResponseHeaders(204, -1);
            } catch (InterruptedException | IOException ignored) {
                // the client has already gone
            } finally {
                ex.close();
            }
        });
        server.start();
        HttpRecipeNotifier notifier = notifierFor(server, Duration.ofMillis(200));

        long millis;
        try {
            long start = System.nanoTime();
            assertThrows(DownstreamUnavailable.class, () -> notifier.published(RecipeId.newId()));
            millis = Duration.ofNanos(System.nanoTime() - start).toMillis();
        } finally {
            server.stop(0);
        }
        assertTrue(millis < 900, "gave up after " + millis + " ms, expected about 200");
        assertEquals(1, calls.get(), "the POST is attempted once");
    }

    @Test
    void connectionRefusedIsUnavailable() throws Exception {
        HttpServer closed = HttpServer.create(new InetSocketAddress("127.0.0.1", 0), 0);
        HttpRecipeNotifier notifier = notifierFor(closed, Duration.ofSeconds(2));
        closed.stop(0); // nothing listens on that port any more
        assertThrows(DownstreamUnavailable.class, () -> notifier.published(RecipeId.newId()));
    }

    @ParameterizedTest
    @ValueSource(ints = {429, 500, 503, 504})
    void tryLaterAnswersAreUnavailableAndPostedOnce(int status) throws Exception {
        AtomicInteger calls = new AtomicInteger();
        HttpRecipeNotifier notifier = notifierFor(answering(status, calls, new AtomicReference<>()), Duration.ofSeconds(2));

        assertThrows(DownstreamUnavailable.class, () -> notifier.published(RecipeId.newId()));
        assertEquals(1, calls.get());
    }

    @ParameterizedTest
    @ValueSource(ints = {400, 401, 404, 409})
    void badRequestAnswersAreRejectedAndPostedOnce(int status) throws Exception {
        AtomicInteger calls = new AtomicInteger();
        HttpRecipeNotifier notifier = notifierFor(answering(status, calls, new AtomicReference<>()), Duration.ofSeconds(2));

        assertThrows(DownstreamRejected.class, () -> notifier.published(RecipeId.newId()));
        assertEquals(1, calls.get());
    }

    @Test
    void a2xxAnswerIsSuccess() throws Exception {
        AtomicInteger calls = new AtomicInteger();
        HttpRecipeNotifier notifier = notifierFor(answering(204, calls, new AtomicReference<>()), Duration.ofSeconds(2));

        assertDoesNotThrow(() -> notifier.published(RecipeId.newId()));
        assertEquals(1, calls.get());
    }

    @Test
    void theOutboundPostRepeatsTheCorrelationId() throws Exception {
        AtomicReference<String> seen = new AtomicReference<>();
        HttpRecipeNotifier notifier = notifierFor(answering(204, new AtomicInteger(), seen), Duration.ofSeconds(2));

        MDC.put("correlationId", "recipe-4421");
        notifier.published(RecipeId.newId());

        assertEquals("recipe-4421", seen.get());
    }

    @Test
    void mapSplitsTryLaterFromBadRequest() {
        assertEquals(DownstreamUnavailable.class, HttpRecipeNotifier.map(429).getClass());
        assertEquals(DownstreamUnavailable.class, HttpRecipeNotifier.map(502).getClass());
        assertEquals(DownstreamRejected.class, HttpRecipeNotifier.map(422).getClass());
        assertEquals(DownstreamRejected.class, HttpRecipeNotifier.map(404).getClass());
    }
}
