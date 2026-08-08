package com.glentech.portfolio.controller;

import com.glentech.portfolio.model.ContactMessage;
import com.glentech.portfolio.repository.ContactMessageRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/messages")
public class AdminMessageController {

    private final ContactMessageRepository repository;

    public AdminMessageController(ContactMessageRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<ContactMessage> list() {
        return repository.findAllByOrderByCreatedAtDesc();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
