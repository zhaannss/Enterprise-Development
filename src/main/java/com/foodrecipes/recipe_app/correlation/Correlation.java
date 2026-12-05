package com.foodrecipes.recipe_app.correlation;

import org.slf4j.MDC;

import java.util.UUID;

/** The one correlation id of a request: chosen once by {@link CorrelationFilter}, read everywhere else. */
public final class Correlation {

    public static final String HEADER = "X-Correlation-Id";
    public static final String MDC_KEY = "correlationId";

    static final int MAX_LENGTH = 64;

    private Correlation() {
    }

    /** The id of the current request. {@code missing} means the filter did not run. Never mints an id. */
    public static String current() {
        String id = MDC.get(MDC_KEY);
        return id == null || id.isBlank() ? "missing" : id;
    }

    /** A caller's id is kept when it is short and has no whitespace or control characters; otherwise a UUID. */
    static String clean(String raw) {
        if (raw == null || raw.isBlank() || raw.length() > MAX_LENGTH) {
            return UUID.randomUUID().toString();
        }
        if (raw.chars().anyMatch(c -> Character.isWhitespace(c) || Character.isISOControl(c))) {
            return UUID.randomUUID().toString();
        }
        return raw;
    }
}
