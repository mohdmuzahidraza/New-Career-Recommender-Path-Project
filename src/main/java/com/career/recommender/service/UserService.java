package com.career.recommender.service;

import com.career.recommender.entity.User;
import com.career.recommender.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User addUser(User user) {

        Optional<User> existingUser =
                userRepository.findByEmail(user.getEmail());

        if (existingUser.isPresent()) {
            return existingUser.get();
        }

        return userRepository.save(user);
    }

    public User signup(
            String name,
            String email,
            String password) {

        Optional<User> existingUser =
                userRepository.findByEmail(email);

        if (existingUser.isPresent()) {
            throw new RuntimeException(
                    "Email already registered"
            );
        }

        User user =
                new User(
                        name,
                        email,
                        password
                );

        return userRepository.save(user);
    }

    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }
    public User login(String email, String password) {

        Optional<User> existingUser =
                userRepository.findByEmail(email);

        if (existingUser.isEmpty()) {
            throw new RuntimeException(
                    "User not found"
            );
        }

        User user = existingUser.get();

        if (!user.getPassword().equals(password)) {
            throw new RuntimeException(
                    "Invalid password"
            );
        }

        return user;
    }
}