import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './StudentApplication.css';

const StudentDashboard = ({ onBack, onLogout, user, initialData }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    studentId: '',
    course: '',
    dob: '',
    phone: '',
    reason: '',
  });

  const [loading, setLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        fullName: initialData.fullName || '',
        studentId: initialData.studentId || '',
        course: initialData.course || '',
        dob: initialData.dob || '',
        phone: initialData.phone || '',
        reason: initialData.reason || '',
      });
    }
  }, [initialData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const dataToSubmit = { ...formData, email: user?.email, status: initialData ? initialData.status : "PENDING" };

    try {
      if (initialData) {
        await axios.put(`http://localhost:8087/api/students/update/${initialData.id}`, dataToSubmit);
      } else {
        await axios.post("http://localhost:8087/api/students/apply", dataToSubmit);
      }
      setIsSubmitted(true);
    } catch (error) {
      alert("Submission failed.");
    } finally {
      setLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="main-wrapper narrow">
        <div className="success-card">
          <div className="success-icon">✨</div>
          <h2>Updated!</h2>
          <p>Your application has been saved.</p>
          <button onClick={() => setIsSubmitted(false)} className="update-btn">Back to Form</button>
        </div>
      </div>
    );
  }

  return (
    <div className="main-wrapper narrow">
      {/* 1. TOP HEADER */}
      <div className="dashboard-header">
        <div className="header-left">
          <h2 className="portal-title">My Application</h2>
          <p className="portal-subtitle">{user?.email}</p>
        </div>
        <div className={`status-badge ${initialData?.status?.toLowerCase() || 'pending'}`}>
          {initialData?.status || 'PENDING'}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="student-form">
        
        {/* 2. MIDDLE CONTENT (Form Fields) */}
        <div className="form-fields-container">
          <div className="input-group">
            <label>Full Name</label>
            <input type="text" name="fullName" value={formData.fullName} required onChange={handleInputChange} />
          </div>

          <div className="input-group">
            <label>Student ID</label>
            <input type="text" name="studentId" value={formData.studentId} required onChange={handleInputChange} />
          </div>

          <div className="form-row">
            <div className="input-group flex-1">
              <label>Course</label>
              <select name="course" value={formData.course} required onChange={handleInputChange}>
                <option value="">Select...</option>
                <option value="Engineering">Engineering</option>
                <option value="MBA">MBA</option>
                <option value="Science">Science</option>
              </select>
            </div>
            <div className="input-group flex-1">
              <label>Phone</label>
              <input type="tel" name="phone" value={formData.phone} required onChange={handleInputChange} />
            </div>
          </div>

          <div className="input-group">
            <label>Statement of Purpose</label>
            <textarea name="reason" value={formData.reason} required onChange={handleInputChange} />
          </div>
        </div>

        {/* 3. BOTTOM ACTIONS (Guaranteed to be at the end) */}
        <div className="dashboard-actions">
          <button type="submit" disabled={loading} className="update-btn">
            {loading ? "Saving..." : initialData ? "Update Application" : "Submit Now"}
          </button>
          
          <div className="or-divider">
            <span>Account Options</span>
          </div>

          <button type="button" onClick={onLogout} className="logout-secondary-btn">
            Logout from Portal
          </button>
        </div>
      </form>
    </div>
  );
};

export default StudentDashboard;