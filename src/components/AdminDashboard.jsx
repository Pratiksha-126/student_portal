import React, { useEffect, useState } from 'react';
import axios from 'axios';
// STEP 1: Import the CSS file here
import './AdminDashboard.css'; 

export default function AdminDashboard({ onLogout, onViewApplication }) {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    const API_BASE_URL = "http://localhost:8087/api/admin/applications";

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        setLoading(true);
        try {
            const response = await axios.get(API_BASE_URL);
            setApplications(response.data);
        } catch (error) {
            console.error("Error fetching applications:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-container">
            {/* STEP 2: Inline styles removed - now handled by .admin-header class */}
            <div className="admin-header">
                <div className="header-text">
                    <h2>Admin Management</h2>
                    <p>Total Applications: {applications.length}</p>
                </div>
                <button className="logout-btn" onClick={onLogout}>Logout Admin</button>
            </div>

            {loading ? (
                <div className="loader">Loading Database...</div>
            ) : (
                <div className="table-responsive">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Student Name</th>
                                <th>Email</th>
                                <th>Course</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {applications.length > 0 ? (
                                applications.map((app) => (
                                    <tr key={app.id}>
                                        <td><strong>{app.fullName}</strong></td>
                                        <td>{app.email}</td>
                                        <td>{app.course}</td>
                                        <td>
                                            <span className={`status-pill ${app.status?.toLowerCase() || 'pending'}`}>
                                                {app.status || "PENDING"}
                                            </span>
                                        </td>
                                        <td>
                                            <button 
                                                className="btn-view" 
                                                onClick={() => onViewApplication(app)}
                                            >
                                                View Form
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="empty-row">
                                        No student applications found in the database.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}