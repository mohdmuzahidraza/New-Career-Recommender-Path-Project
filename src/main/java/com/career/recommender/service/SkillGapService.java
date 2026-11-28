package com.career.recommender.service;

import com.career.recommender.entity.CareerSkill;
import com.career.recommender.entity.LearningResource;
import com.career.recommender.entity.SkillGap;
import com.career.recommender.entity.SkillGapResource;
import com.career.recommender.entity.UserSkill;

import com.career.recommender.repository.CareerSkillRepository;
import com.career.recommender.repository.LearningResourceRepository;
import com.career.recommender.repository.UserSkillRepository;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class SkillGapService {

    private final CareerSkillRepository careerSkillRepository;
    private final UserSkillRepository userSkillRepository;
    private final LearningResourceRepository learningResourceRepository;

    public SkillGapService(
            CareerSkillRepository careerSkillRepository,
            UserSkillRepository userSkillRepository,
            LearningResourceRepository learningResourceRepository) {

        this.careerSkillRepository = careerSkillRepository;
        this.userSkillRepository = userSkillRepository;
        this.learningResourceRepository = learningResourceRepository;
    }

    public List<SkillGap> getSkillGaps(Long userId, Long careerId) {

        List<SkillGap> skillGaps = new ArrayList<>();

        List<CareerSkill> careerSkills =
                careerSkillRepository.findByCareerId(careerId);

        List<UserSkill> userSkills =
                userSkillRepository.findByUserId(userId);

        for (CareerSkill careerSkill : careerSkills) {

            int requiredLevel = careerSkill.getImportance();

            int currentLevel = 0;

            for (UserSkill userSkill : userSkills) {

                if (userSkill.getSkillId()
                        .equals(careerSkill.getSkillId())) {

                    currentLevel = userSkill.getProficiency();
                    break;
                }
            }

            int gap = requiredLevel - currentLevel;

            if (gap < 0) {
                gap = 0;
            }

            SkillGap skillGap =
                    new SkillGap(
                            careerSkill.getSkillId(),
                            requiredLevel,
                            currentLevel,
                            gap
                    );

            skillGaps.add(skillGap);
        }

        return skillGaps;
    }

    public List<SkillGapResource> getSkillGapResources(
            Long userId, Long careerId) {

        List<SkillGapResource> result = new ArrayList<>();

        List<CareerSkill> careerSkills =
                careerSkillRepository.findByCareerId(careerId);

        List<UserSkill> userSkills =
                userSkillRepository.findByUserId(userId);

        for (CareerSkill careerSkill : careerSkills) {

            int requiredLevel = careerSkill.getImportance();

            int currentLevel = 0;

            for (UserSkill userSkill : userSkills) {

                if (userSkill.getSkillId()
                        .equals(careerSkill.getSkillId())) {

                    currentLevel = userSkill.getProficiency();
                    break;
                }
            }

            int gap = requiredLevel - currentLevel;

            if (gap < 0) {
                gap = 0;
            }

            List<LearningResource> resources =
                    learningResourceRepository.findBySkillId(
                            careerSkill.getSkillId());

            SkillGapResource skillGapResource =
                    new SkillGapResource(
                            careerSkill.getSkillId(),
                            requiredLevel,
                            currentLevel,
                            gap,
                            resources
                    );

            result.add(skillGapResource);
        }

        return result;
    }
}