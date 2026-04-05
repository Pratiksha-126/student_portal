package com.example.StudentPortal.service;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.StudentPortal.entity.User;
import com.example.StudentPortal.repository.UserRepository;

import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    // Logic for Registering a New User
    public String registerUser(User user) {
        // 1. Check if email is already in the database
        Optional<User> existingUser = userRepository.findByEmail(user.getEmail());
        if (existingUser.isPresent()) {
            return "Email already exists!";
        }

        // 2. Save the user if email is unique
        userRepository.save(user);
        return "User registered successfully";
    }

    // Logic for Logging In
    public Optional<User> loginUser(String email, String password) {
        Optional<User> user = userRepository.findByEmail(email);
        
        // Check if user exists AND if the password matches
        if (user.isPresent() && user.get().getPassword().equals(password)) {
            return user; // This is already an Optional<User>, so it works!
        }
        
        return Optional.empty(); // Return an empty "box" if login fails
    }
}
