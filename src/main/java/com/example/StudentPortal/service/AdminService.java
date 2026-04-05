package com.example.StudentPortal.service;

import com.example.StudentPortal.entity.Student; // Your Application Form Entity
import com.example.StudentPortal.repository.StudentRepository; // Your Application Repository
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AdminService {

    @Autowired
    private StudentRepository studentRepository;

    // Fetch all submitted application forms
    public List<Student> getAllApplications() {
        return studentRepository.findAll();
    }

    // Approve or Reject an application by updating its status field
    public void updateApplicationStatus(String id, String status) {
        Optional<Student> studentOp = studentRepository.findById(id);
        if (studentOp.isPresent()) {
            Student student = studentOp.get();
            student.setStatus(status); // Sets to "APPROVED" or "REJECTED"
            studentRepository.save(student);
        }
    }

    // Delete an application record entirely from MongoDB
    public void deleteApplication(String id) {
        studentRepository.deleteById(id);
    }
    public void updateStatus(String id, String newStatus) {
        studentRepository.findById(id).ifPresent(student -> {
            student.setStatus(newStatus);
            studentRepository.save(student);
        });
    }
}