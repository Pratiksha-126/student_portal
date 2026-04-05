package com.example.StudentPortal.repository;


import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.example.StudentPortal.entity.User;

import java.util.Optional;

@Repository
public interface UserRepository extends MongoRepository<User, String> {
    
    // This allows us to check if a user exists during Login and Signup
    Optional<User> findByEmail(String email);
}
