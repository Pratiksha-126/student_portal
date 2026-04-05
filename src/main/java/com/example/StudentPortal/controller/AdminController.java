package com.example.StudentPortal.controller;

import com.example.StudentPortal.entity.Student;
import com.example.StudentPortal.service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminController {

    @Autowired
    private AdminService adminService;

    // GET: http://localhost:8082/api/admin/applications
    @GetMapping("/applications")
    public List<Student> getApplications() {
        return adminService.getAllApplications();
    }

    // PUT: http://localhost:8082/api/admin/applications/{id}/status?status=APPROVED
    @PutMapping("/applications/{id}/status")
    public ResponseEntity<String> updateStatus(@PathVariable String id, @RequestParam String status) {
        adminService.updateApplicationStatus(id, status);
        return ResponseEntity.ok("Application status updated to: " + status);
    }

    // DELETE: http://localhost:8082/api/admin/applications/{id}
    @DeleteMapping("/applications/{id}")
    public ResponseEntity<String> deleteApplication(@PathVariable String id) {
        adminService.deleteApplication(id);
        return ResponseEntity.ok("Application deleted successfully");
    }
}