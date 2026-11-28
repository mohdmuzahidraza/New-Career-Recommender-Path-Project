package com.career.recommender.controller;

import com.career.recommender.entity.Recommendation;
import com.career.recommender.service.RecommendationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recommendations")
public class RecommendationController {

    private final RecommendationService recommendationService;

    public RecommendationController(RecommendationService recommendationService) {
        this.recommendationService = recommendationService;
    }

    @GetMapping
    public List<Recommendation> getAllRecommendations() {
        return recommendationService.getAllRecommendations();
    }

    @PostMapping
    public Recommendation addRecommendation(@RequestBody Recommendation recommendation) {
        return recommendationService.addRecommendation(recommendation);
    }

    @GetMapping("/generate/{userId}")
    public List<Recommendation> generateRecommendations(@PathVariable Long userId) {
        return recommendationService.generateRecommendations(userId);
    }
}