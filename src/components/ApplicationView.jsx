import React from 'react';
import axios from 'axios';
import './ApplicationView.css'; // Ensure you import the new CSS

// Receive the student data and the back function from App.js
const ApplicationView = ({ student, onBack }) => {
    const API_BASE_URL = "http://localhost:8087/api/admin/applications";

    const handleStatusUpdate = async (newStatus) => {
        try {
            await axios.put(`${API_BASE_URL}/${student.id}/status`, null, {
                params: { status: newStatus }
            });
            alert(`Application ${newStatus}!`);
            onBack(); // Return to dashboard after updating
        } catch (error) {
            alert("Update failed.");
        }
    };

    if (!student) return <div className="main-wrapper">No student selected.</div>;

    return (
        <div className="main-wrapper" style={{ textAlign: 'left', maxWidth: '700px' }}>
            <button onClick={onBack} className="back-arrow">← Back to List</button>
            
            <h2 className="portal-title">Review Application</h2>
            <p className="portal-subtitle">Reviewing details for <strong>{student.fullName}</strong></p>

            <div className="info-grid">
                <div className="info-item"><strong>Email:</strong> {student.email}</div>
                <div className="info-item"><strong>Student ID:</strong> {student.studentId}</div>
                <div className="info-item"><strong>Course:</strong> {student.course}</div>
                <div className="info-item"><strong>Phone:</strong> {student.phone}</div>
                <div className="info-item"><strong>DOB:</strong> {student.dob}</div>
                <div className="info-item">
                    <span className={`status-pill ${student.status?.toLowerCase()}`}>
                        Current Status: {student.status || "PENDING"}
                    </span>
                </div>
            </div>

            <div className="reason-section">
                <h3>Motivation / Reason</h3>
                <p>{student.reason}</p>
            </div>

            <div className="admin-actions-bar">
                <button className="btn-approve" onClick={() => handleStatusUpdate("APPROVED")}>Approve</button>
                <button className="btn-reject" onClick={() => handleStatusUpdate("REJECTED")}>Reject</button>
                <button className="btn-delete" style={{background: '#e74c3c', color: 'white'}} onClick={() => {/* your delete logic */}}>Delete Record</button>
            </div>
        </div>
    );
};

export default ApplicationView;