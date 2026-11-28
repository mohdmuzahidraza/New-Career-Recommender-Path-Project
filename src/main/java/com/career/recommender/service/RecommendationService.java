
package com.career.recommender.service;

import com.career.recommender.entity.Recommendation;
import com.career.recommender.entity.Career;
import com.career.recommender.entity.CareerSkill;
import com.career.recommender.entity.UserSkill;

import com.career.recommender.repository.RecommendationRepository;
import com.career.recommender.repository.CareerRepository;
import com.career.recommender.repository.CareerSkillRepository;
import com.career.recommender.repository.UserSkillRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class RecommendationService {

    private final RecommendationRepository recommendationRepository;
    private final CareerRepository careerRepository;
    private final CareerSkillRepository careerSkillRepository;
    private final UserSkillRepository userSkillRepository;

    public RecommendationService(
            RecommendationRepository recommendationRepository,
            CareerRepository careerRepository,
            CareerSkillRepository careerSkillRepository,
            UserSkillRepository userSkillRepository) {

        this.recommendationRepository = recommendationRepository;
        this.careerRepository = careerRepository;
        this.careerSkillRepository = careerSkillRepository;
        this.userSkillRepository = userSkillRepository;
    }

    public List<Recommendation> getAllRecommendations() {
        return recommendationRepository.findAll();
    }

    public Recommendation addRecommendation(Recommendation recommendation) {
        return recommendationRepository.save(recommendation);
    }

    @Transactional
    public List<Recommendation> generateRecommendations(Long userId) {

        List<UserSkill> userSkills =
                userSkillRepository.findByUserId(userId);

        if (userSkills.isEmpty()) {
            throw new IllegalArgumentException(
                    "Please add your skills before generating recommendations."
            );
        }

        // Store user's skills in a HashMap
        Map<Long, Integer> userSkillMap = new HashMap<>();

        for (UserSkill userSkill : userSkills) {
            userSkillMap.put(
                    userSkill.getSkillId(),
                    userSkill.getProficiency()
            );
        }

        // Remove previous recommendations
        recommendationRepository.deleteByUserId(userId);

        List<Recommendation> recommendations = new ArrayList<>();

        List<Career> careers = careerRepository.findAll();

        for (Career career : careers) {

            List<CareerSkill> careerSkills =
                    careerSkillRepository.findByCareerId(career.getId());

            double totalScore = 0;
            double totalImportance = 0;

            for (CareerSkill careerSkill : careerSkills) {

                int requiredLevel = careerSkill.getImportance();

                int userLevel = userSkillMap.getOrDefault(
                        careerSkill.getSkillId(), 0
                );

                double skillScore =
                        Math.min(userLevel, requiredLevel)
                                / (double) requiredLevel;

                totalScore += skillScore * requiredLevel;
                totalImportance += requiredLevel;
            }

            double matchPercentage = 0;

            if (totalImportance > 0) {
                matchPercentage =
                        (totalScore / totalImportance) * 100;
            }

            Recommendation recommendation = new Recommendation(
                    userId,
                    career.getId(),
                    matchPercentage
            );

            recommendations.add(recommendation);
        }

        return recommendationRepository.saveAll(recommendations);
    }
}
