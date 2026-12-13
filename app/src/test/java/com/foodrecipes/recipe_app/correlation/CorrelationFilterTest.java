package com.foodrecipes.recipe_app.correlation;

import org.junit.jupiter.api.Test;
import org.slf4j.MDC;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockHttpServletResponse;

import java.util.UUID;
import java.util.concurrent.atomic.AtomicReference;

import static org.junit.jupiter.api.Assertions.*;

class CorrelationFilterTest {

    private final CorrelationFilter filter = new CorrelationFilter();

    private MockHttpServletResponse run(String header, AtomicReference<String> seenInChain) throws Exception {
        MockHttpServletRequest request = new MockHttpServletRequest("GET", "/api/v1/recipes");
        if (header != null) {
            request.addHeader("X-Correlation-Id", header);
        }
        MockHttpServletResponse response = new MockHttpServletResponse();
        filter.doFilter(request, response, (req, res) -> seenInChain.set(Correlation.current()));
        return response;
    }

    @Test
    void aCleanCallerIdIsKeptEchoedAndVisibleInMdc() throws Exception {
        AtomicReference<String> seen = new AtomicReference<>();
        MockHttpServletResponse response = run("recipe-4421", seen);

        assertEquals("recipe-4421", response.getHeader("X-Correlation-Id"));
        assertEquals("recipe-4421", seen.get());
    }

    @Test
    void mdcIsEmptyAfterTheRequest() throws Exception {
        run("recipe-4421", new AtomicReference<>());
        assertNull(MDC.get("correlationId"));
        assertEquals("missing", Correlation.current());
    }

    @Test
    void noHeaderBecomesOneUuidUsedEverywhere() throws Exception {
        AtomicReference<String> seen = new AtomicReference<>();
        MockHttpServletResponse response = run(null, seen);

        String id = response.getHeader("X-Correlation-Id");
        assertDoesNotThrow(() -> UUID.fromString(id));
        assertEquals(id, seen.get());
    }

    @Test
    void blankLongOrSpacedHeadersAreReplaced() throws Exception {
        for (String bad : new String[] {" ", "x".repeat(65), "has space", "tab\there"}) {
            MockHttpServletResponse response = run(bad, new AtomicReference<>());
            String id = response.getHeader("X-Correlation-Id");
            assertNotEquals(bad, id);
            assertDoesNotThrow(() -> UUID.fromString(id));
        }
    }

    @Test
    void sixtyFourCharactersAreStillAccepted() throws Exception {
        String id = "x".repeat(64);
        assertEquals(id, run(id, new AtomicReference<>()).getHeader("X-Correlation-Id"));
    }
}
