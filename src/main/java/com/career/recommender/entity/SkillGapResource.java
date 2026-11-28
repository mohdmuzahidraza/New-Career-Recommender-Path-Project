package com.career.recommender.entity;

import java.util.List;

public class SkillGapResource {

    private Long skillId;

    private int requiredLevel;

    private int currentLevel;

    private int gap;

    private List<LearningResource> resources;

    public SkillGapResource() {
    }

    public SkillGapResource(
            Long skillId,
            int requiredLevel,
            int currentLevel,
            int gap,
            List<LearningResource> resources) {

        this.skillId = skillId;
        this.requiredLevel = requiredLevel;
        this.currentLevel = currentLevel;
        this.gap = gap;
        this.resources = resources;
    }

    public Long getSkillId() {
        return skillId;
    }

    public void setSkillId(Long skillId) {
        this.skillId = skillId;
    }

    public int getRequiredLevel() {
        return requiredLevel;
    }

    public void setRequiredLevel(int requiredLevel) {
        this.requiredLevel = requiredLevel;
    }

    public int getCurrentLevel() {
        return currentLevel;
    }

    public void setCurrentLevel(int currentLevel) {
        this.currentLevel = currentLevel;
    }

    public int getGap() {
        return gap;
    }

    public void setGap(int gap) {
        this.gap = gap;
    }

    public List<LearningResource> getResources() {
        return resources;
    }

    public void setResources(List<LearningResource> resources) {
        this.resources = resources;
    }
}