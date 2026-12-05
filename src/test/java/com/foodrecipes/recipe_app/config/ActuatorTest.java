package com.foodrecipes.recipe_app.config;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.core.env.Environment;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.test.web.servlet.MockMvc;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.hamcrest.Matchers.not;
import static org.hamcrest.Matchers.containsString;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.jwt;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class ActuatorTest {

    @Autowired
    private MockMvc mvc;

    @Test
    void healthIsUpWithoutDetails() throws Exception {
        mvc.perform(get("/actuator/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("UP"))
                .andExpect(content().string(not(containsString("jdbc"))));
    }

    @Test
    void healthNeedsNoToken() throws Exception {
        mvc.perform(get("/actuator/health")).andExpect(status().isOk());
    }

    @Test
    void infoStaysClosedWithoutAToken() throws Exception {
        mvc.perform(get("/actuator/info"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.code").value("UNAUTHENTICATED"));
    }

    @Test
    void metricsEnvAndHeapdumpAreNotExposedSo404WithoutAToken() throws Exception {
        for (String endpoint : new String[] {"metrics", "env", "heapdump", "beans", "shutdown"}) {
            mvc.perform(get("/actuator/" + endpoint))
                    .andExpect(status().isNotFound())
                    .andExpect(jsonPath("$.code").value("NOT_FOUND"));
        }
    }

    @Test
    void metricsEnvAndHeapdumpAreAlso404ForTheSeniorRole() throws Exception {
        for (String endpoint : new String[] {"metrics", "env", "heapdump"}) {
            mvc.perform(get("/actuator/" + endpoint).with(jwt().authorities(new SimpleGrantedAuthority("ROLE_SENIOR"))))
                    .andExpect(status().isNotFound());
        }
    }

    @Test
    void onlyHealthAndInfoAreExposed(@Autowired Environment environment) {
        assertEquals("health, info", environment.getProperty("management.endpoints.web.exposure.include"));
    }
}
