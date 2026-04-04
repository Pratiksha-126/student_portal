import React, { useEffect, useState } from 'react';
import axios from 'axios';

/**
 * AdminDashboard Component
 * @param {Function} onLogout - Function to handle admin logout
 * @param {Function} onViewApplication - Function to switch to the full-page view
 */
export default function AdminDashboard({ onLogout, onViewApplication }) {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    const API_BASE_URL = "http://localhost:8087/api/admin/applications";

    // Fetch all applications on component mount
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
            {/* Header Section */}
            <div className="admin-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div className="header-text">
                    <h2 style={{ margin: 0 }}>Admin Management</h2>
                    <p style={{ margin: 0, color: '#666' }}>Total Applications: {applications.length}</p>
                </div>
                <button className="logout-btn" onClick={onLogout}>Logout Admin</button>
            </div>

            {/* Table Section */}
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
                                            {/* CHANGE MADE HERE: 
                                                Instead of opening a local modal, we call the parent function.
                                                This tells App.js to switch the view to "view-details".
                                            */}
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
                                    <td colSpan="5" style={{ textAlign: 'center', padding: '30px', color: '#999' }}>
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