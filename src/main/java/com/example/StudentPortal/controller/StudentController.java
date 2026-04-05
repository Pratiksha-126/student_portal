package com.example.StudentPortal.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.StudentPortal.entity.Student;
import com.example.StudentPortal.service.StudentService;

import java.util.List;

@RestController
@RequestMapping("/api/students")
// Ensure this matches your React Port (usually 3000 or 5173)
@CrossOrigin(origins = "http://localhost:3000") 
public class StudentController {

    @Autowired
    private StudentService service;

    /**
     * 1. POST (Create Application)
     * This method now includes a debug check to ensure 'email' is arriving.
     */
    @PostMapping("/apply")
    public Student create(@RequestBody Student student) {
        // --- DEBUG LOGGING ---
        // If this prints 'null', the problem is in your StudentApplication.jsx
        System.out.println("--- NEW APPLICATION RECEIVED ---");
        System.out.println("Full Name: " + student.getFullName());
        System.out.println("Email Sent from React: " + student.getEmail());
        System.out.println("Status: " + student.getStatus());
        
        // Ensure status is PENDING if not provided
        if (student.getStatus() == null) {
            student.setStatus("PENDING");
        }

        return service.saveStudent(student);
    }

    /**
     * 2. GET (All Applications)
     * Used by the Admin to see everything.
     */
    @GetMapping("/all")
    public List<Student> getAll() {
        return service.getAllStudents();
    }

    /**
     * 3. GET (By ID)
     */
    @GetMapping("/find/{id}")
    public Student getById(@PathVariable String id) {
        return service.getStudentById(id).orElse(null);
    }

    /**
     * 4. PUT (Update Application)
     * Crucial for the Admin to change status from PENDING to APPROVED.
     */
    @PutMapping("/update/{id}")
    public Student update(@PathVariable String id, @RequestBody Student student) {
        System.out.println("Updating Application ID: " + id + " to Status: " + student.getStatus());
        return service.updateStudent(id, student);
    }

    /**
     * 5. DELETE
     */
    @DeleteMapping("/delete/{id}")
    public String delete(@PathVariable String id) {
        service.deleteStudent(id);
        return "Student application " + id + " deleted successfully.";
    }
}