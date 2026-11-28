package com.career.recommender.controller;

import com.career.recommender.dto.LoginRequest;
import com.career.recommender.dto.SignupRequest;
import com.career.recommender.entity.User;
import com.career.recommender.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }

    @PostMapping
    public User addUser(@RequestBody User user) {
        return userService.addUser(user);
    }

    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody SignupRequest request) {

        try {

            User user = userService.signup(
                    request.getName(),
                    request.getEmail(),
                    request.getPassword()
            );

            return ResponseEntity.ok(user);

        } catch (RuntimeException e) {

            if ("Email already registered".equals(e.getMessage())) {

                return ResponseEntity
                        .badRequest()
                        .body("Email already registered");

            }

            return ResponseEntity
                    .internalServerError()
                    .body("Something went wrong");
        }
    }

    @PostMapping("/login")
    public User login(@RequestBody LoginRequest request) {

        return userService.login(
                request.getEmail(),
                request.getPassword()
        );
    }

    @DeleteMapping("/{id}")
    public void deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
    }
}