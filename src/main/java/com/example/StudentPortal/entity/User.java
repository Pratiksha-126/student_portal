package com.example.StudentPortal.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "users")
public class User {
    @Id
    private String id;
    private String name;      // Matches "name" from React
    private String email;     // Matches "email" from React
    private String password;  // Matches "password" from React

    public User() {}

    // Add Getters and Setters for name, email, and password
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
}
