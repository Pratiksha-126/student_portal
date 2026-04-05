package com.example.StudentPortal.entity;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "applications")
public class Student {

    @Id
    private String id;
    private String fullName;
    private String email;      // <--- ADD THIS LINE
    private String studentId;
    private String course;
    private String dob;
    private String phone;
    private String reason;
    private String status = "PENDING";

    public Student() {
    }

    // Update your All-Args Constructor to include email
    public Student(String id, String fullName, String email, String studentId, String course, String dob, String phone, String reason, String status) {
        this.id = id;
        this.fullName = fullName;
        this.email = email;    // <--- ADD THIS LINE
        this.studentId = studentId;
        this.course = course;
        this.dob = dob;
        this.phone = phone;
        this.reason = reason;
        this.status = status;
    }

    // --- ADD GETTER AND SETTER FOR EMAIL ---
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    // Keep your existing getters and setters...
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }
    public String getStudentId() { return studentId; }
    public void setStudentId(String studentId) { this.studentId = studentId; }
    public String getCourse() { return course; }
    public void setCourse(String course) { this.course = course; }
    public String getDob() { return dob; }
    public void setDob(String dob) { this.dob = dob; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }
}