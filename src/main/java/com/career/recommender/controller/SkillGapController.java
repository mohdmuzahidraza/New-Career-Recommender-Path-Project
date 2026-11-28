package com.career.recommender.controller;

import com.career.recommender.entity.SkillGap;
import com.career.recommender.entity.SkillGapResource;
import com.career.recommender.service.SkillGapService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/skill-gaps")
public class SkillGapController {

    private final SkillGapService skillGapService;

    public SkillGapController(SkillGapService skillGapService) {
        this.skillGapService = skillGapService;
    }

    @GetMapping("/{userId}/{careerId}")
    public List<SkillGap> getSkillGaps(
            @PathVariable Long userId,
            @PathVariable Long careerId) {

        return skillGapService.getSkillGaps(userId, careerId);
    }

    @GetMapping("/{userId}/{careerId}/resources")
    public List<SkillGapResource> getSkillGapResources(
            @PathVariable Long userId,
            @PathVariable Long careerId) {

        return skillGapService.getSkillGapResources(userId, careerId);
    }
}