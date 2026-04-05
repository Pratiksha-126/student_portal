package com.example.StudentPortal.service;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.StudentPortal.entity.Student;
import com.example.StudentPortal.repository.StudentRepository;

import java.util.List;
import java.util.Optional;

@Service
public class StudentService {

    @Autowired
    private StudentRepository repository;

    // POST: Create
    public Student saveStudent(Student student) {
        return repository.save(student);
    }

    // GET: All
    public List<Student> getAllStudents() {
        return repository.findAll();
    }

    // GET: By ID
    public Optional<Student> getStudentById(String id) {
        return repository.findById(id);
    }

    // DELETE: Delete
    public void deleteStudent(String id) {
        repository.deleteById(id);
    }

    // PUT: Update
    public Student updateStudent(String id, Student newDetails) {
        return repository.findById(id).map(student -> {
            student.setFullName(newDetails.getFullName());
            student.setStudentId(newDetails.getStudentId());
            student.setCourse(newDetails.getCourse());
            student.setDob(newDetails.getDob());
            student.setPhone(newDetails.getPhone());
            student.setReason(newDetails.getReason());
            return repository.save(student);
        }).orElseThrow(() -> new RuntimeException("Student not found with id " + id));
    }
}