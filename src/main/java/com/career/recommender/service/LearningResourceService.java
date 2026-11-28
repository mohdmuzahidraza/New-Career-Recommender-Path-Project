package com.career.recommender.service;

import com.career.recommender.entity.LearningResource;
import com.career.recommender.repository.LearningResourceRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LearningResourceService {

    private final LearningResourceRepository learningResourceRepository;

    public LearningResourceService(
            LearningResourceRepository learningResourceRepository) {

        this.learningResourceRepository = learningResourceRepository;
    }

    public List<LearningResource> getAllResources() {
        return learningResourceRepository.findAll();
    }

    public List<LearningResource> getResourcesBySkill(Long skillId) {
        return learningResourceRepository.findBySkillId(skillId);
    }

    public LearningResource addResource(LearningResource resource) {
        return learningResourceRepository.save(resource);
    }

    public void deleteResource(Long id) {
        learningResourceRepository.deleteById(id);
    }
}