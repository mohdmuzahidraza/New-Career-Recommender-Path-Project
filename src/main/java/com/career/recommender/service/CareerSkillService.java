
package com.career.recommender.service;

import com.career.recommender.entity.CareerSkill;
import com.career.recommender.repository.CareerSkillRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CareerSkillService {

    private final CareerSkillRepository careerSkillRepository;

    public CareerSkillService(CareerSkillRepository careerSkillRepository) {
        this.careerSkillRepository = careerSkillRepository;
    }

    // Get all career-skill mappings
    public List<CareerSkill> getAllCareerSkills() {
        return careerSkillRepository.findAll();
    }

    // Add one career-skill mapping
    public CareerSkill addCareerSkill(CareerSkill careerSkill) {
        return careerSkillRepository.save(careerSkill);
    }

    // Add multiple career-skill mappings
    public List<CareerSkill> addCareerSkills(
            List<CareerSkill> careerSkills) {
        return careerSkillRepository.saveAll(careerSkills);
    }
}
