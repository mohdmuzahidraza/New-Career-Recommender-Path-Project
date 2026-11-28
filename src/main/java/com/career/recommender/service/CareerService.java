
package com.career.recommender.service;

import com.career.recommender.entity.Career;
import com.career.recommender.repository.CareerRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CareerService {

    private final CareerRepository careerRepository;

    public CareerService(CareerRepository careerRepository) {
        this.careerRepository = careerRepository;
    }

    // Get all careers
    public List<Career> getAllCareers() {
        return careerRepository.findAll();
    }

    // Add one career
    public Career addCareer(Career career) {
        return careerRepository.save(career);
    }

    // Add multiple careers
    public List<Career> addCareers(List<Career> careers) {
        return careerRepository.saveAll(careers);
    }

    // Update an existing career
    public Career updateCareer(Long id, Career updatedCareer) {

        Career existingCareer = careerRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Career not found"));

        existingCareer.setTitle(updatedCareer.getTitle());
        existingCareer.setDescription(updatedCareer.getDescription());
        existingCareer.setCategory(updatedCareer.getCategory());

        return careerRepository.save(existingCareer);
    }

    // Delete a career
    public void deleteCareer(Long id) {
        careerRepository.deleteById(id);
    }
}
