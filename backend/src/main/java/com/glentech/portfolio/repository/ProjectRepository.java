package com.glentech.portfolio.repository;

import com.glentech.portfolio.model.Project;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ProjectRepository extends JpaRepository<Project, String> {

    List<Project> findByPublishedTrueOrderByFeaturedDesc();

    Optional<Project> findBySlug(String slug);
}
