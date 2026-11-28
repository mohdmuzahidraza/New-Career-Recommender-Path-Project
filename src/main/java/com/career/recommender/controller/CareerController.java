
package com.career.recommender.controller;

import com.career.recommender.entity.Career;
import com.career.recommender.service.CareerService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/careers")
@CrossOrigin(origins = "*")
public class CareerController {

    private final CareerService careerService;

    public CareerController(CareerService careerService) {
        this.careerService = careerService;
    }

    // Get all careers
    @GetMapping
    public List<Career> getAllCareers() {
        return careerService.getAllCareers();
    }

    // Add one career
    @PostMapping
    public Career addCareer(@RequestBody Career career) {
        return careerService.addCareer(career);
    }

    // Add multiple careers
    @PostMapping("/bulk")
    public List<Career> addCareers(@RequestBody List<Career> careers) {
        return careerService.addCareers(careers);
    }

    // Update an existing career
    @PutMapping("/{id}")
    public Career updateCareer(
            @PathVariable Long id,
            @RequestBody Career career) {
        return careerService.updateCareer(id, career);
    }

    // Delete a career
    @DeleteMapping("/{id}")
    public void deleteCareer(@PathVariable Long id) {
        careerService.deleteCareer(id);
    }
}
