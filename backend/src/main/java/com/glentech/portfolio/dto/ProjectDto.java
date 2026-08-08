package com.glentech.portfolio.dto;

import java.util.List;

public record ProjectDto(
        String id,
        String title,
        String slug,
        String tagline,
        String description,
        String longDescription,
        String category,
        String color,
        String image,
        List<String> tech,
        List<String> features,
        Links links,
        boolean featured,
        boolean published) {

    public record Links(String demo, String repo) {
    }
}
