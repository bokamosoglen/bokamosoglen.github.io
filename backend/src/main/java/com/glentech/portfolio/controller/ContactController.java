package com.glentech.portfolio.controller;

import com.glentech.portfolio.model.ContactMessage;
import com.glentech.portfolio.repository.ContactMessageRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Instant;

@RestController
@RequestMapping("/api/contact")
public class ContactController {

    private final ContactMessageRepository repository;

    public ContactController(ContactMessageRepository repository) {
        this.repository = repository;
    }

    @PostMapping
    public ResponseEntity<Void> submit(@Valid @RequestBody ContactMessage message) {
        message.setId(null);
        message.setCreatedAt(Instant.now());
        repository.save(message);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }
}
