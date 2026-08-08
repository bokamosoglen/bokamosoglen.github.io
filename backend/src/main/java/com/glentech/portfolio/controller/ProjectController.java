package com.glentech.portfolio.controller;

import com.glentech.portfolio.repository.ProjectRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/projects")
public class ProjectController {

    private final ProjectRepository repository;

    public ProjectController(ProjectRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public ResponseEntity<?> listPublished() {
        return ResponseEntity.ok(repository.findByPublishedTrueOrderByFeaturedDesc());
    }

    @GetMapping("/{slug}")
    public ResponseEntity<?> bySlug(@PathVariable String slug) {
        return repository.findBySlug(slug)
                .filter(p -> p.isPublished())
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
}
