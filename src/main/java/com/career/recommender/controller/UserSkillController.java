
package com.career.recommender.controller;

import com.career.recommender.entity.UserSkill;
import com.career.recommender.service.UserSkillService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/user-skills")
public class UserSkillController {

    private final UserSkillService userSkillService;

    public UserSkillController(UserSkillService userSkillService) {
        this.userSkillService = userSkillService;
    }

    // Get all user skills
    @GetMapping
    public List<UserSkill> getAllUserSkills() {
        return userSkillService.getAllUserSkills();
    }

    // Get skills for a specific user
    @GetMapping("/user/{userId}")
    public List<UserSkill> getUserSkills(
            @PathVariable Long userId) {
        return userSkillService.getUserSkillsByUserId(userId);
    }

    // Add a user skill
    @PostMapping
    public UserSkill addUserSkill(
            @RequestBody UserSkill userSkill) {
        return userSkillService.addUserSkill(userSkill);
    }

    // Delete skills for a user
    @DeleteMapping("/user/{userId}")
    public void deleteUserSkills(
            @PathVariable Long userId) {
        userSkillService.deleteUserSkills(userId);
    }
}
