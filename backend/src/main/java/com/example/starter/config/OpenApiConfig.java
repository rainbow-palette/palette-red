package com.example.starter.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    OpenAPI starterOpenApi() {
        return new OpenAPI().info(new Info()
                .title("Java + TypeScript Starter API")
                .version("v1")
                .description("친구와 함께 확장하기 위한 기본 REST API"));
    }
}
