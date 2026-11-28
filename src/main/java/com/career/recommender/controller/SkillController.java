
package com.career.recommender.controller;

import com.career.recommender.entity.Skill;
import com.career.recommender.service.SkillService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/skills")
@CrossOrigin(origins = "*")
public class SkillController {

    private final SkillService skillService;

    public SkillController(SkillService skillService) {
        this.skillService = skillService;
    }

    // Get all skills
    @GetMapping
    public List<Skill> getAllSkills() {
        return skillService.getAllSkills();
    }

    // Add one skill
    @PostMapping
    public Skill addSkill(@RequestBody Skill skill) {
        return skillService.addSkill(skill);
    }

    // Add multiple skills
    @PostMapping("/bulk")
    public List<Skill> addSkills(@RequestBody List<Skill> skills) {
        return skillService.addSkills(skills);
    }
}
