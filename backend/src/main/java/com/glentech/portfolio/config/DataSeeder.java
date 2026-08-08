package com.glentech.portfolio.config;

import com.glentech.portfolio.model.Education;
import com.glentech.portfolio.model.Experience;
import com.glentech.portfolio.model.Project;
import com.glentech.portfolio.model.Skill;
import com.glentech.portfolio.repository.EducationRepository;
import com.glentech.portfolio.repository.ExperienceRepository;
import com.glentech.portfolio.repository.ProjectRepository;
import com.glentech.portfolio.repository.SkillRepository;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.List;

@Component
public class DataSeeder implements ApplicationRunner {

    private final ProjectRepository projects;
    private final SkillRepository skills;
    private final ExperienceRepository experience;
    private final EducationRepository education;

    public DataSeeder(
            ProjectRepository projects,
            SkillRepository skills,
            ExperienceRepository experience,
            EducationRepository education) {
        this.projects = projects;
        this.skills = skills;
        this.experience = experience;
        this.education = education;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (projects.count() > 0) {
            return;
        }
        seedProjects();
        seedSkills();
        seedExperience();
        seedEducation();
    }

    private void seedProjects() {
        Project collab = project("collabedit", "CollabEdit", "Real-Time Collaboration App",
                "A real-time collaborative editing app with live cursors, presence awareness and version history.",
                "CollabEdit is a collaborative editing platform built for teams that need to write together. "
                        + "It uses operational transforms over WebSockets to keep every document in sync across users, "
                        + "with live cursor positions, presence indicators and a full version history timeline so nothing is ever lost.",
                "Real-Time", "#6d5ef2",
                List.of("React", "TypeScript", "WebSockets", "CRDT", "Redis", "Node.js"),
                List.of("Live cursors & presence for every collaborator",
                        "Operational transforms keep documents conflict-free",
                        "Version history with one-click restore",
                        "Optimistic UI updates with offline-aware sync"),
                "https://github.com/bokamosoglen", true);

        Project shop = project("secureshop", "SecureShop", "Secure E-Commerce Platform",
                "A secure e-commerce platform with encrypted checkout, PCI-aligned payments and fraud detection.",
                "SecureShop is an e-commerce platform engineered around security. It encrypts payment data in transit "
                        + "and at rest, aligns checkout flows to PCI DSS requirements, and layers in rules-based fraud "
                        + "detection that flags risky orders before they are processed.",
                "E-Commerce", "#0ea5a4",
                List.of("React", "Stripe", "Node.js", "PostgreSQL", "Redis", "Docker"),
                List.of("End-to-end encrypted checkout flow",
                        "PCI-aligned payment handling via Stripe",
                        "Rules-based fraud detection engine",
                        "Admin dashboard with live order analytics"),
                "https://github.com/bokamosoglen", true);

        Project pulse = project("devpulse", "DevPulse", "DevOps Monitoring Dashboard",
                "A real-time DevOps monitoring dashboard with live metrics, incident alerts and automated deployments.",
                "DevPulse gives engineering teams a single pane of glass over their infrastructure. It streams live "
                        + "CPU, memory and request metrics, raises incident alerts the moment thresholds break, and wires "
                        + "into CI pipelines to trigger automated deployments and rollbacks.",
                "DevOps", "#34d399",
                List.of("React", "Go", "Grafana", "Prometheus", "Kubernetes", "Docker"),
                List.of("Live metrics streaming from multiple clusters",
                        "Anomaly-based incident alerting with paging",
                        "CI integration for automated deploys & rollbacks",
                        "Multi-environment topology map"),
                "https://github.com/bokamosoglen", true);

        projects.saveAll(List.of(collab, shop, pulse));
    }

    private Project project(String slug, String title, String tagline, String description,
                            String longDescription, String category, String color,
                            List<String> tech, List<String> features, String repoUrl, boolean featured) {
        Project p = new Project();
        p.setId(slug);
        p.setTitle(title);
        p.setSlug(slug);
        p.setTagline(tagline);
        p.setDescription(description);
        p.setLongDescription(longDescription);
        p.setCategory(category);
        p.setColor(color);
        p.setTech(tech);
        p.setFeatures(features);
        p.setRepoUrl(repoUrl);
        p.setFeatured(featured);
        p.setPublished(true);
        Instant now = Instant.now();
        p.setCreatedAt(now);
        p.setUpdatedAt(now);
        return p;
    }

    private void seedSkills() {
        List<Skill> list = List.of(
                skill("react", "React", "Frontend", 90),
                skill("angular", "Angular", "Frontend", 85),
                skill("typescript", "TypeScript", "Frontend", 88),
                skill("css", "CSS / UI Engineering", "Frontend", 92),
                skill("java", "Java", "Backend", 85),
                skill("kotlin", "Kotlin", "Backend", 80),
                skill("spring", "Spring Boot", "Backend", 80),
                skill("node", "Node.js", "Backend", 82),
                skill("postgres", "PostgreSQL", "Database", 80),
                skill("sql", "SQL", "Database", 85),
                skill("docker", "Docker", "DevOps", 75),
                skill("linux", "Linux", "DevOps", 78));
        skills.saveAll(list);
    }

    private Skill skill(String id, String name, String category, int level) {
        Skill s = new Skill();
        s.setId(id);
        s.setName(name);
        s.setCategory(category);
        s.setLevel(level);
        return s;
    }

    private void seedExperience() {
        Experience e = new Experience();
        e.setId("freelance");
        e.setRole("Freelance Full-Stack Developer");
        e.setCompany("Glen Tech");
        e.setPeriod("Present");
        e.setDescription("Designing and building web applications for clients — from product UI/UX through to scalable backend systems.");
        e.setTech(List.of("React", "Angular", "Spring Boot", "PostgreSQL"));
        e.setCurrent(true);
        experience.save(e);
    }

    private void seedEducation() {
        Education edu = new Education();
        edu.setId("tut");
        edu.setSchool("Tshwane University of Technology");
        edu.setQualification("Information Technology (Development)");
        edu.setPeriod("In Progress");
        edu.setDescription("Specialising in software development, web engineering and systems analysis.");
        education.save(edu);
    }
}
