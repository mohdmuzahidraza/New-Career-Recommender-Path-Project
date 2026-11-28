package com.career.recommender.entity;

public class SkillGap {

    private Long skillId;

    private int requiredLevel;

    private int currentLevel;

    private int gap;

    public SkillGap() {
    }

    public SkillGap(Long skillId, int requiredLevel, int currentLevel, int gap) {
        this.skillId = skillId;
        this.requiredLevel = requiredLevel;
        this.currentLevel = currentLevel;
        this.gap = gap;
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
}