package com.ecommerce.gateway.controller;

import com.ecommerce.gateway.util.JwtUtils;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Mono;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final JwtUtils jwtUtils;

    public AuthController(JwtUtils jwtUtils) {
        this.jwtUtils = jwtUtils;
    }

    @PostMapping("/login")
    public Mono<ResponseEntity<Map<String, String>>> login(@RequestBody(required = false) Map<String, String> body) {
        String email = (body != null && body.containsKey("email")) ? body.get("email") : "customer@enterprise.com";
        String token = jwtUtils.generateToken(email);
        return Mono.just(ResponseEntity.ok(Map.of(
                "token", token,
                "email", email
        )));
    }
}
