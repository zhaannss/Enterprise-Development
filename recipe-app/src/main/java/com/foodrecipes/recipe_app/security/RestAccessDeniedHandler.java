package com.foodrecipes.recipe_app.security;

import java.io.IOException;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.web.access.AccessDeniedHandler;

/** Valid token, wrong role: 403 with the Lab 4 error record. */
public class RestAccessDeniedHandler implements AccessDeniedHandler {

    @Override
    public void handle(HttpServletRequest request, HttpServletResponse response,
                       AccessDeniedException accessDeniedException) throws IOException {
        JsonErrors.write(request, response, HttpServletResponse.SC_FORBIDDEN,
                "FORBIDDEN", "not allowed for your role");
    }
}
