package com.glentech.portfolio.controller;

import com.glentech.portfolio.security.JwtService;
import com.glentech.portfolio.security.LoginRequest;
import com.glentech.portfolio.security.LoginResponse;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final JwtService jwtService;

    private final List<RoleAccount> accounts;

    public AuthController(JwtService jwtService,
                          @Value("${app.users.admin.username:admin}") String adminUser,
                          @Value("${app.users.admin.password:glenadmin2026}") String adminPass,
                          @Value("${app.users.editor.username:editor}") String editorUser,
                          @Value("${app.users.editor.password:gleneditor2026}") String editorPass,
                          @Value("${app.users.viewer.username:viewer}") String viewerUser,
                          @Value("${app.users.viewer.password:glenviewer2026}") String viewerPass) {
        this.jwtService = jwtService;
        this.accounts = List.of(
                new RoleAccount(adminUser, adminPass, "ADMIN"),
                new RoleAccount(editorUser, editorPass, "EDITOR"),
                new RoleAccount(viewerUser, viewerPass, "VIEWER"));
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest request) {
        for (RoleAccount account : accounts) {
            if (account.username.equals(request.username()) && account.password.equals(request.password())) {
                String token = jwtService.generateToken(request.username(), account.role);
                return ResponseEntity.ok(new LoginResponse(token, account.role));
            }
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
    }

    private record RoleAccount(String username, String password, String role) {}
}
