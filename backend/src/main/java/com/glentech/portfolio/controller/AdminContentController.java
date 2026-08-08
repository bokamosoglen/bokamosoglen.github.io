package com.glentech.portfolio.controller;

import com.glentech.portfolio.model.Education;
import com.glentech.portfolio.model.Experience;
import com.glentech.portfolio.model.Skill;
import com.glentech.portfolio.repository.EducationRepository;
import com.glentech.portfolio.repository.ExperienceRepository;
import com.glentech.portfolio.repository.SkillRepository;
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

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/admin")
public class AdminContentController {

    private final SkillRepository skills;
    private final ExperienceRepository experience;
    private final EducationRepository education;

    public AdminContentController(
            SkillRepository skills,
            ExperienceRepository experience,
            EducationRepository education) {
        this.skills = skills;
        this.experience = experience;
        this.education = education;
    }

    // ---- Skills ----
    @GetMapping("/skills")
    public List<Skill> listSkills() {
        return skills.findAll();
    }

    @PostMapping("/skills")
    public ResponseEntity<Skill> createSkill(@RequestBody Skill skill) {
        skill.setId(skill.getId() == null || skill.getId().isBlank() ? UUID.randomUUID().toString() : skill.getId());
        return ResponseEntity.status(HttpStatus.CREATED).body(skills.save(skill));
    }

    @PutMapping("/skills/{id}")
    public ResponseEntity<Skill> updateSkill(@PathVariable String id, @RequestBody Skill skill) {
        return skills.findById(id)
                .map(existing -> {
                    skill.setId(id);
                    return ResponseEntity.ok(skills.save(skill));
                })
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/skills/{id}")
    public ResponseEntity<Void> deleteSkill(@PathVariable String id) {
        skills.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // ---- Experience ----
    @GetMapping("/experience")
    public List<Experience> listExperience() {
        return experience.findAll();
    }

    @PostMapping("/experience")
    public ResponseEntity<Experience> createExperience(@RequestBody Experience item) {
        item.setId(item.getId() == null || item.getId().isBlank() ? UUID.randomUUID().toString() : item.getId());
        return ResponseEntity.status(HttpStatus.CREATED).body(experience.save(item));
    }

    @PutMapping("/experience/{id}")
    public ResponseEntity<Experience> updateExperience(@PathVariable String id, @RequestBody Experience item) {
        return experience.findById(id)
                .map(existing -> {
                    item.setId(id);
                    return ResponseEntity.ok(experience.save(item));
                })
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/experience/{id}")
    public ResponseEntity<Void> deleteExperience(@PathVariable String id) {
        experience.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // ---- Education ----
    @GetMapping("/education")
    public List<Education> listEducation() {
        return education.findAll();
    }

    @PostMapping("/education")
    public ResponseEntity<Education> createEducation(@RequestBody Education item) {
        item.setId(item.getId() == null || item.getId().isBlank() ? UUID.randomUUID().toString() : item.getId());
        return ResponseEntity.status(HttpStatus.CREATED).body(education.save(item));
    }

    @PutMapping("/education/{id}")
    public ResponseEntity<Education> updateEducation(@PathVariable String id, @RequestBody Education item) {
        return education.findById(id)
                .map(existing -> {
                    item.setId(id);
                    return ResponseEntity.ok(education.save(item));
                })
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/education/{id}")
    public ResponseEntity<Void> deleteEducation(@PathVariable String id) {
        education.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
