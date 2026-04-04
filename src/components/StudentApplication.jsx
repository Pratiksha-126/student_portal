import React, { useState, useEffect } from 'react';
import axios from 'axios';

const StudentApplication = ({ onBack, user, initialData }) => {
  // Initialize state: if initialData exists, use it (Update Mode), otherwise empty (New Mode)
  const [formData, setFormData] = useState({
    fullName: '',
    studentId: '',
    course: '',
    dob: '',
    phone: '',
    reason: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Sync initialData if it changes or component mounts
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
    
    const dataToSubmit = {
      ...formData,
      email: user?.email, 
      status: initialData ? initialData.status : "PENDING" // Keep status if updating
    };

    try {
      if (initialData) {
        // UPDATE MODE: Use the specific ID from initialData
        await axios.put(`http://localhost:8087/api/students/update/${initialData.id}`, dataToSubmit);
      } else {
        // NEW MODE: Create a fresh application
        await axios.post("http://localhost:8087/api/students/apply", dataToSubmit);
      }
      setIsSubmitted(true);
    } catch (error) {
      console.error("API Error:", error);
      alert("Action failed. Please check if the server is running on port 8087.");
    } finally {
      setLoading(false);
    }
  };

  // Success View
  if (isSubmitted) {
    return (
      <div className="main-wrapper">
        <div style={{ textAlign: 'center', padding: '40px 20px' }}>
          <div style={{ fontSize: '60px', marginBottom: '20px' }}>{initialData ? "🔄" : "✅"}</div>
          <h2 className="portal-title" style={{ color: 'var(--success-green)' }}>
            {initialData ? "Changes Saved!" : "Success!"}
          </h2>
          <p className="portal-subtitle">
            Thank you, <strong>{formData.fullName}</strong>. Your application for <strong>{formData.course}</strong> has been {initialData ? "updated" : "submitted"}.
          </p>
          <button onClick={onBack} style={{ marginTop: '20px' }}>Go to Dashboard</button>
        </div>
      </div>
    );
  }

  return (
    <div className="main-wrapper">
      {/* Header with Back Arrow */}
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '25px' }}>
        <button onClick={onBack} className="back-arrow">←</button>
        <div>
          <h2 className="portal-title">
            {initialData ? "Update Application" : "Student Application"}
          </h2>
          <p className="portal-subtitle">
            {initialData ? "Modify your current application details below." : "Fill out the form to start your journey."}
          </p>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="application-form">
        
        <div className="input-group">
          <label>Full Name</label>
          <input 
            type="text" 
            name="fullName" 
            value={formData.fullName}
            placeholder="John Doe" 
            required 
            onChange={handleInputChange} 
          />
        </div>

        <div className="input-group">
          <label>Student ID</label>
          <input 
            type="text" 
            name="studentId" 
            value={formData.studentId}
            placeholder="e.g. STU-12345" 
            required 
            onChange={handleInputChange} 
          />
        </div>

        <div className="input-group">
          <label>Course Selection</label>
          <select 
            name="course" 
            value={formData.course}
            required 
            onChange={handleInputChange}
          >
            <option value="">-- Select Course --</option>
            <option value="Engineering">Engineering</option>
            <option value="MBA">MBA</option>
            <option value="Science">Science</option>
          </select>
        </div>

        <div style={{ display: 'flex', gap: '15px', marginBottom: '10px' }}>
          <div className="input-group" style={{ flex: 1 }}>
            <label>Date of Birth</label>
            <input 
              type="date" 
              name="dob" 
              value={formData.dob}
              required 
              onChange={handleInputChange} 
            />
          </div>
          <div className="input-group" style={{ flex: 1 }}>
            <label>Phone Number</label>
            <input 
              type="tel" 
              name="phone" 
              value={formData.phone}
              placeholder="Contact No." 
              required 
              onChange={handleInputChange} 
            />
          </div>
        </div>

        <div className="input-group">
          <label>Why do you want to join?</label>
          <textarea 
            name="reason" 
            value={formData.reason}
            placeholder="Briefly describe your motivation..." 
            required 
            onChange={handleInputChange} 
            style={{ height: '120px' }}
          />
        </div>

        <button 
          type="submit" 
          disabled={loading}
          style={{ width: '100%', marginTop: '20px' }}
        >
          {loading ? "Processing..." : initialData ? "Update Application" : "Submit Application"}
        </button>
      </form>
    </div>
  );
};

export default StudentApplication;