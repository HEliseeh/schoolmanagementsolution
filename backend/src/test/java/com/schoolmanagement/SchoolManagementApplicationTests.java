package com.schoolmanagement;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.test.context.bean.override.mockito.MockitoBean;

/** Demarre le contexte complet sur un PostgreSQL reel (Testcontainers ; Docker requis). */
@Import(TestcontainersConfiguration.class)
@SpringBootTest(properties = "jobrunr.dashboard.enabled=false")
class SchoolManagementApplicationTests {

    @MockitoBean
    JwtDecoder jwtDecoder;

    @Test
    void contextLoads() {
    }
}
