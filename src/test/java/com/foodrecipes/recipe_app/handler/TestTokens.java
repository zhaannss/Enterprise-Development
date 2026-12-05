package com.foodrecipes.recipe_app.handler;

import com.foodrecipes.recipe_app.correlation.CorrelationFilter;
import org.springframework.http.MediaType;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.RequestPostProcessor;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;

import com.jayway.jsonpath.JsonPath;

import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.jwt;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/** Test helpers: a MockMvc with the real filter chain, fake tokens for slices, real tokens for full tests. */
final class TestTokens {

    private TestTokens() {
    }

    static MockMvc secured(WebApplicationContext context) {
        // the correlation filter goes first, as in the real container (before Spring Security)
        return MockMvcBuilders.webAppContextSetup(context)
                .addFilters(new CorrelationFilter())
                .apply(springSecurity())
                .build();
    }

    static RequestPostProcessor junior() {
        return as("ann", "ROLE_JUNIOR");
    }

    static RequestPostProcessor senior() {
        return as("olga", "ROLE_SENIOR");
    }

    static RequestPostProcessor as(String name, String authority) {
        return jwt().jwt(j -> j.subject(name)).authorities(new SimpleGrantedAuthority(authority));
    }

    /** Logs in against the real endpoint and returns the Authorization header value. */
    static String bearer(MockMvc mvc, String username, String password) throws Exception {
        String json = mvc.perform(post("/api/v1/auth/login").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"" + username + "\",\"password\":\"" + password + "\"}"))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString();
        return "Bearer " + JsonPath.<String>read(json, "$.accessToken");
    }
}
