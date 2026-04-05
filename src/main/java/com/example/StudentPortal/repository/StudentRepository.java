package com.example.StudentPortal.repository;


import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.example.StudentPortal.entity.Student;

@Repository
public interface StudentRepository extends MongoRepository<Student, String> {
    // No code needed here! Spring handles the logic.
}
