package com.glentech.portfolio.controller;

import com.glentech.portfolio.dto.ProjectDto;
import com.glentech.portfolio.dto.ProjectMapper;
import com.glentech.portfolio.model.Project;
import com.glentech.portfolio.repository.ProjectRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Instant;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin/projects")
public class AdminProjectController {

    private final ProjectRepository repository;

    public AdminProjectController(ProjectRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<ProjectDto> list() {
        return repository.findAll().stream()
                .map(ProjectMapper::toDto)
                .collect(Collectors.toList());
    }

    @PostMapping
    public ResponseEntity<ProjectDto> create(@RequestBody ProjectDto dto) {
        Project entity = new Project();
        ProjectMapper.toEntity(dto, entity);
        Instant now = Instant.now();
        entity.setCreatedAt(now);
        entity.setUpdatedAt(now);
        return ResponseEntity.status(HttpStatus.CREATED).body(ProjectMapper.toDto(repository.save(entity)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ProjectDto> update(@PathVariable String id, @RequestBody ProjectDto dto) {
        return repository.findById(id)
                .map(existing -> {
                    ProjectMapper.toEntity(dto, existing);
                    existing.setUpdatedAt(Instant.now());
                    return ResponseEntity.ok(ProjectMapper.toDto(repository.save(existing)));
                })
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable String id) {
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
