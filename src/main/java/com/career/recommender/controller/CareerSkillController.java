
package com.career.recommender.controller;

import com.career.recommender.entity.CareerSkill;
import com.career.recommender.service.CareerSkillService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/career-skills")
@CrossOrigin(origins = "*")
public class CareerSkillController {

    private final CareerSkillService careerSkillService;

    public CareerSkillController(CareerSkillService careerSkillService) {
        this.careerSkillService = careerSkillService;
    }

    // Get all career-skill mappings
    @GetMapping
    public List<CareerSkill> getAllCareerSkills() {
        return careerSkillService.getAllCareerSkills();
    }

    // Add one career-skill mapping
    @PostMapping
    public CareerSkill addCareerSkill(
            @RequestBody CareerSkill careerSkill) {
        return careerSkillService.addCareerSkill(careerSkill);
    }

    // Add multiple career-skill mappings
    @PostMapping("/bulk")
    public List<CareerSkill> addCareerSkills(
            @RequestBody List<CareerSkill> careerSkills) {
        return careerSkillService.addCareerSkills(careerSkills);
    }
}
