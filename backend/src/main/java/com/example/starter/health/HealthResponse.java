package com.example.starter.health;

import java.time.OffsetDateTime;

public record HealthResponse(
        String status,
        String application,
        String javaVersion,
        OffsetDateTime serverTime
) {
}
