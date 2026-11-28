package com.career.recommender.repository;

import com.career.recommender.entity.Recommendation;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RecommendationRepository extends JpaRepository<Recommendation, Long> {

    void deleteByUserId(Long userId);

}