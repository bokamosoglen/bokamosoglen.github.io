package com.glentech.portfolio.controller;

import com.glentech.portfolio.model.Education;
import com.glentech.portfolio.model.Experience;
import com.glentech.portfolio.model.Skill;
import com.glentech.portfolio.repository.EducationRepository;
import com.glentech.portfolio.repository.ExperienceRepository;
import com.glentech.portfolio.repository.SkillRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api")
public class ContentController {

    private final SkillRepository skills;
    private final ExperienceRepository experience;
    private final EducationRepository education;

    public ContentController(
            SkillRepository skills,
            ExperienceRepository experience,
            EducationRepository education) {
        this.skills = skills;
        this.experience = experience;
        this.education = education;
    }

    @GetMapping("/skills")
    public List<Skill> skills() {
        return skills.findAll();
    }

    @GetMapping("/experience")
    public List<Experience> experience() {
        return experience.findAllByOrderByCurrentDesc();
    }

    @GetMapping("/education")
    public List<Education> education() {
        return education.findAll();
    }
}
