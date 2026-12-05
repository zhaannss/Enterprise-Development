package com.foodrecipes.recipe_app.security;

import java.io.IOException;

import com.foodrecipes.recipe_app.correlation.Correlation;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

/**
 * 401 and 403 are produced inside the filter chain, so {@code @RestControllerAdvice} never sees them.
 * This writes the same record as Lab 4: {@code code}, {@code message}, {@code correlationId}.
 * The id is the one {@code CorrelationFilter} chose (it runs first); nothing is minted here.
 */
final class JsonErrors {

    private JsonErrors() {
    }

    static void write(HttpServletRequest request, HttpServletResponse response,
                      int status, String code, String message) throws IOException {
        response.setStatus(status);
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        response.getWriter().write("{\"code\":\"" + escape(code)
                + "\",\"message\":\"" + escape(message)
                + "\",\"correlationId\":\"" + escape(Correlation.current()) + "\"}");
    }

    private static String escape(String value) {
        StringBuilder out = new StringBuilder(value.length() + 8);
        for (char c : value.toCharArray()) {
            switch (c) {
                case '"' -> out.append("\\\"");
                case '\\' -> out.append("\\\\");
                default -> {
                    if (c < 0x20) {
                        out.append(String.format("\\u%04x", (int) c));
                    } else {
                        out.append(c);
                    }
                }
            }
        }
        return out.toString();
    }
}
