import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import Login from './components/Login';
import Signup from './components/Signup';
import Home from './components/Home';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import StudentApplication from './components/StudentApplication';
import AdminDashboard from './components/AdminDashboard';
import ApplicationView from './components/ApplicationView';

export default function App() {
  const [view, setView] = useState("home");
  const [user, setUser] = useState(null); 
  const [students, setStudents] = useState([]); 
  const [loading, setLoading] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null); 

  const API_BASE_URL = "http://localhost:8087/api/admin/applications";

  // Fetch data whenever the user logs in or switches to a data-heavy view
  useEffect(() => {
    if (user && (view === "dashboard" || view === "admin")) {
      const fetchData = async () => {
        setLoading(true);
        try {
          const response = await axios.get(API_BASE_URL);
          if (user.role === "admin") {
            setStudents(response.data);
          } else {
            // Filter to find only applications belonging to the logged-in student
            const myApps = response.data.filter(app => 
              app.email?.toLowerCase().trim() === user.email?.toLowerCase().trim()
            );
            setStudents(myApps);
          }
        } catch (error) {
          console.error("Fetch error:", error);
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }
  }, [view, user]); 

  // --- Logic for Update Functionality ---
  // We check if the student already has an application in the system
  const existingApplication = students.find(app => 
    app.email?.toLowerCase().trim() === user?.email?.toLowerCase().trim()
  );

  const handleLoginSuccess = (userData) => {
    setUser(userData); 
    setView(userData.role === "admin" ? "admin" : "dashboard");
  };

  const handleLogout = () => {
    setUser(null);
    setStudents([]);
    setSelectedStudent(null);
    setView("home");
  };

  const handleViewDetails = (student) => {
    setSelectedStudent(student);
    setView("view-details");
  };

  const handleOpenUpdateForm = () => {
    // We pass the existing application data to the form
    setSelectedStudent(existingApplication);
    setView("apply");
  };

  const handleOpenNewForm = () => {
    // Ensure the form starts empty
    setSelectedStudent(null);
    setView("apply");
  };

  return (
    <div className="app-container">
      <Navbar view={view} setView={setView} user={user} />

      <div className="main-wrapper">
        {/* Auth & Home Views */}
        {view === "home" && <Home onGetStarted={() => setView("signup")} />}
        {view === "signup" && <Signup switchToLogin={() => setView("login")} />}
        {view === "login" && <Login switchToSignup={() => setView("signup")} onLoginSuccess={handleLoginSuccess} />}

        {/* Admin Views */}
        {view === "admin" && (
          <AdminDashboard 
            onLogout={handleLogout} 
            onViewApplication={handleViewDetails} 
          />
        )}

        {view === "view-details" && (
          <ApplicationView 
            student={selectedStudent} 
            onBack={() => setView("admin")} 
          />
        )}

        {/* Student Application / Update View */}
        {view === "apply" && (
          user ? (
            <StudentApplication 
              onBack={() => setView("dashboard")} 
              user={user} 
              initialData={selectedStudent} // This prop tells the form if it's an update
            />
          ) : <Login onLoginSuccess={handleLoginSuccess} />
        )}

        {/* Student Dashboard */}
        {view === "dashboard" && (
          <div className="dashboard-container">
            <h2 className="portal-title" style={{ textAlign: 'center' }}>Student Portal</h2>
            <p style={{ textAlign: 'center', marginBottom: '25px' }}>
              Welcome back, <strong>{user?.name}</strong>
            </p>
            
            <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '30px' }}>
               {/* Toggle Button: If application exists, show "Update", else show "Submit" */}
               {existingApplication ? (
                 <button 
                   className="btn-update" 
                   style={{ background: 'var(--warning-orange)' }} 
                   onClick={handleOpenUpdateForm}
                 >
                   ✎ Update My Application
                 </button>
               ) : (
                 <button className="btn-primary" onClick={handleOpenNewForm}>
                   + Submit New Form
                 </button>
               )}
               <button className="logout" onClick={handleLogout}>Logout</button>
            </div>

            <hr style={{ border: '0', borderTop: '1px solid #eee', marginBottom: '30px' }} />

            {loading ? (
              <div className="loader">Refreshing status...</div>
            ) : (
              <div className="student-grid">
                {students.length > 0 ? (
                  students.map((student) => (
                    <div key={student.id} className="student-box">
                      <div className={`status-pill ${student.status?.toLowerCase() || 'pending'}`}>
                        {student.status || "PENDING"}
                      </div>
                      <h3 style={{ marginTop: '15px', color: 'var(--primary-purple)' }}>{student.fullName}</h3>
                      <div className="info-item" style={{ marginTop: '10px' }}>
                        <small>COURSE</small>
                        <p><strong>{student.course}</strong></p>
                      </div>
                      <div className="info-item">
                        <small>STUDENT ID</small>
                        <p><strong>{student.studentId}</strong></p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p style={{ textAlign: 'center', gridColumn: '1/-1', color: 'var(--text-gray)' }}>
                    No applications found. Please submit a new form.
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}