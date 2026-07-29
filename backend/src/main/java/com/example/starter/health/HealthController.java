package com.example.starter.health;

import com.example.starter.common.ApiResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.OffsetDateTime;

@RestController
@RequestMapping("/api/health")
public class HealthController {

    @GetMapping
    public ApiResponse<HealthResponse> health() {
        HealthResponse response = new HealthResponse(
                "UP",
                "java21-typescript-starter",
                System.getProperty("java.version"),
                OffsetDateTime.now()
        );
        return ApiResponse.ok(response);
    }
}
