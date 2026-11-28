package com.career.recommender.controller;

import com.career.recommender.entity.LearningResource;
import com.career.recommender.service.LearningResourceService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/learning-resources")
public class LearningResourceController {

    private final LearningResourceService learningResourceService;

    public LearningResourceController(
            LearningResourceService learningResourceService) {

        this.learningResourceService = learningResourceService;
    }

    @GetMapping
    public List<LearningResource> getAllResources() {
        return learningResourceService.getAllResources();
    }

    @GetMapping("/{skillId}")
    public List<LearningResource> getResourcesBySkill(
            @PathVariable Long skillId) {

        return learningResourceService.getResourcesBySkill(skillId);
    }

    @PostMapping
    public LearningResource addResource(
            @RequestBody LearningResource resource) {

        return learningResourceService.addResource(resource);
    }

    @DeleteMapping("/{id}")
    public void deleteResource(@PathVariable Long id) {
        learningResourceService.deleteResource(id);
    }
}