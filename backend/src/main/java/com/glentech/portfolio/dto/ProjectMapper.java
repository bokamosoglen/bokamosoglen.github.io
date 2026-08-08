package com.glentech.portfolio.dto;

import com.glentech.portfolio.model.Project;

public final class ProjectMapper {

    private ProjectMapper() {
    }

    public static Project toEntity(ProjectDto dto, Project target) {
        target.setId(dto.id() == null || dto.id().isBlank() ? java.util.UUID.randomUUID().toString() : dto.id());
        target.setTitle(dto.title());
        target.setSlug(dto.slug());
        target.setTagline(dto.tagline());
        target.setDescription(dto.description());
        target.setLongDescription(dto.longDescription());
        target.setCategory(dto.category());
        target.setColor(dto.color());
        target.setImage(dto.image());
        target.setTech(dto.tech() == null ? new java.util.ArrayList<>() : dto.tech());
        target.setFeatures(dto.features() == null ? new java.util.ArrayList<>() : dto.features());
        if (dto.links() != null) {
            target.setDemoUrl(dto.links().demo());
            target.setRepoUrl(dto.links().repo());
        }
        target.setFeatured(dto.featured());
        target.setPublished(dto.published());
        return target;
    }

    public static ProjectDto toDto(Project p) {
        return new ProjectDto(
                p.getId(),
                p.getTitle(),
                p.getSlug(),
                p.getTagline(),
                p.getDescription(),
                p.getLongDescription(),
                p.getCategory(),
                p.getColor(),
                p.getImage(),
                p.getTech(),
                p.getFeatures(),
                new ProjectDto.Links(p.getDemoUrl(), p.getRepoUrl()),
                p.isFeatured(),
                p.isPublished());
    }
}
