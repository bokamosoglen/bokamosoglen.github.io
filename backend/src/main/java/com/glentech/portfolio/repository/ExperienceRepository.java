package com.glentech.portfolio.repository;

import com.glentech.portfolio.model.Experience;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ExperienceRepository extends JpaRepository<Experience, String> {

    List<Experience> findAllByOrderByCurrentDesc();
}
