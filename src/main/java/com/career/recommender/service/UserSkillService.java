
package com.career.recommender.service;

import com.career.recommender.entity.UserSkill;
import com.career.recommender.repository.UserSkillRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class UserSkillService {

    private final UserSkillRepository userSkillRepository;

    public UserSkillService(UserSkillRepository userSkillRepository) {
        this.userSkillRepository = userSkillRepository;
    }

    // Get all user skills
    public List<UserSkill> getAllUserSkills() {
        return userSkillRepository.findAll();
    }

    // Get skills for a specific user
    public List<UserSkill> getUserSkillsByUserId(Long userId) {
        return userSkillRepository.findByUserId(userId);
    }

    // Add a user skill
    public UserSkill addUserSkill(UserSkill userSkill) {
        return userSkillRepository.save(userSkill);
    }

    // Delete skills for a user
    @Transactional
    public void deleteUserSkills(Long userId) {
        userSkillRepository.deleteByUserId(userId);
    }
}
