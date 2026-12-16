import React, { useEffect, useState } from 'react';
import '../styles/TeacherProfile.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function TeacherProfile() {

    // Navigate between pages
    const navigate = useNavigate();

    // Store all student details fetched from the backend
    const [students, setStudents] = useState([]);

    // Track the student data loading status
    const [isLoading, setIsLoading] = useState(true);

    // Store API error messages
    const [error, setError] = useState("");

    // Store the selected department for filtering students
    const [selectedDepartment, setSelectedDepartment] = useState("All");

    // Get logged-in teacher details from localStorage
    const teacher = JSON.parse(localStorage.getItem("teacher") || "null");
    // capitalize the first letter of a text
    const capitalize = (text) => {
        return text?.charAt(0).toUpperCase() + text?.slice(1);
    };

    // Remove teacher details and navigate to the login page
    const handleLogout = () =>{
        localStorage.removeItem("teacher");
        navigate("/login")
    }

    // Fetch all registered student details from the backend API
    useEffect(() => {
        const fetchStudents = async () => {
            try {
                
                // Send GET request to retrieve all students
                const response = await axios.get("http://127.0.0.1:8000/api/teacher/students/");

                // Store the fetched student details
                setStudents(response.data);

            } catch (error) {
                
                // Display an error message if the API request fails
                setError("Failed to fetch student details.");

            } finally {
                
                // Stop the loading state after the API request completes
                setIsLoading(false);
            
            }
        };

        fetchStudents();
        
    }, [])

    // Filter students based on the selected department
    const filteredStudents = selectedDepartment === "All" ? students : students.filter((student) => student.department === selectedDepartment);

    return (
        <div className="teacher-dashboard">

            {/* Sidebar */}
            <aside className="teacher-sidebar">

                <div className="sidebar-brand">
                    <i className="bi bi-mortarboard-fill"></i>
                    <span>Teacher Portal</span>
                </div>

                <div className="sidebar-profile">
                    <div className="sidebar-avatar">
                        <i className="bi bi-person-fill"></i>
                    </div>

                    <h5>{capitalize(teacher.fullname)}</h5>
                    <p>Teacher</p>
                </div>

                {/* Sidebar Navigation */}
                <nav className="sidebar-nav">
                    <a href="#profile" className="sidebar-link active">
                        <i className="bi bi-person-circle"></i>
                        <span>My Profile</span>
                    </a>

                    <a href="#students" className="sidebar-link">
                        <i className="bi bi-people-fill"></i>
                        <span>All Students</span>
                    </a>
                </nav>

                {/* Logout */}
                <div className="sidebar-bottom">
                    <button type="button" className="sidebar-link logout-link" onClick={handleLogout}>
                        <i className="bi bi-box-arrow-left"></i>
                        <span>Logout</span>
                    </button>
                </div>

            </aside>

            {/* Main Content */}
            <main className="teacher-main-content">

                {/* Top Header */}
                <header className="teacher-topbar">
                    <div>
                        <h4>Teacher Dashboard</h4>
                        <p>Welcome back, {capitalize(teacher.fullname)}!</p>
                    </div>

                    <div className="topbar-user">
                        <i className="bi bi-person-circle"></i>
                        <span>{teacher.username}</span>
                    </div>
                </header>

                <section className="teacher-content">

                    {/* Page Heading */}
                    <div className="page-heading" id="profile">
                        <h3>My Profile</h3>
                        <p>View your personal information and teaching details.</p>
                    </div>

                    {/* Teacher Profile Card */}
                    <div className="teacher-profile-card">

                        <div className="profile-banner"></div>

                        <div className="profile-main-info">

                            <div className="profile-avatar">
                                <i className="bi bi-person-fill"></i>
                            </div>

                            <div className="profile-name">
                                <h4>{capitalize(teacher.fullname)}</h4>
                                <p>
                                    <i className="bi bi-person-badge"></i>
                                    {teacher.username}
                                </p>
                            </div>

                            <span className="teacher-status">
                                <i className="bi bi-check-circle-fill"></i>
                                Active Teacher
                            </span>

                        </div>

                        {/* Teacher Personal Information */}
                        <div className="profile-details">

                            <div className="section-title">
                                <i className="bi bi-person-lines-fill"></i>
                                <h5>Personal Information</h5>
                            </div>

                            <div className="profile-info-grid">

                                <div className="info-item">
                                    <label>Full Name</label>
                                    <p>{capitalize(teacher.fullname)}</p>
                                </div>

                                <div className="info-item">
                                    <label>Username</label>
                                    <p>{teacher.username}</p>
                                </div>

                                <div className="info-item">
                                    <label>Email Address</label>
                                    <p>{teacher.email}</p>
                                </div>

                                <div className="info-item">
                                    <label>Date of Birth</label>
                                    <p>{teacher.dob}</p>
                                </div>

                                <div className="info-item">
                                    <label>Gender</label>
                                    <p>{capitalize(teacher.gender)}</p>
                                </div>

                                <div className="info-item">
                                    <label>Teaching Subject</label>
                                    <p>{capitalize(teacher.subject)}</p>
                                </div>

                            </div>

                        </div>

                    </div>

                    {/* Students Section */}
                    
                    {/* All Students Section */}
                        <div className="teacher-students-card" id="students">

                            <div className="section-title">
                                <i className="bi bi-people-fill"></i>
                                <h5>All Students</h5>
                            </div>

                            <p className="students-description">
                                View all registered students and their department details.
                            </p>

                            {/* Department Filter Dropdown */}
                            <div className='department-filter'>

                                <label htmlFor="departmentFilter">
                                    <i className="bi bi-funnel-fill"></i>
                                    Filter by Department
                                </label>
                                
                                {/* Select a department to filter the student list */}
                                <select className='form-select' id="departmentFilter" value={selectedDepartment} onChange={(e) => setSelectedDepartment(e.target.value)}>
                                    <option value="All">All Department</option>
                                    <option value="Science">Science</option>
                                    <option value="Commerce">Commerce</option>
                                    <option value="Arts">Arts</option>
                                    <option value="Not Assigned">Not Assigned</option>
                                </select>
                            </div>

                            <div className="table-responsive">
                                <table className="table table-hover align-middle">

                                    <thead className="table-light">
                                        <tr>
                                            <th>S.No</th>
                                            <th>Student Name</th>
                                            <th>Username</th>
                                            <th>Email Address</th>
                                            <th>Department</th>
                                        </tr>
                                    </thead>

                                    <tbody>

                                        {/* Show Loading Message While Fetching Students */}
                                        {isLoading && (
                                            <tr>
                                                <td colSpan="5" className='text-center text-danger'>
                                                    Loading Students...
                                                </td>
                                            </tr>
                                        )}

                                        {/* Display Error Message If API Request Fails */}
                                        {!isLoading && error && (
                                            <tr>
                                                <td colSpan="5" className='text-center text-danger'>
                                                    {error}
                                                </td>
                                            </tr>
                                        )}

                                        {/* Display Message When No Matching Students Are Found */}
                                        {!isLoading && !error && filteredStudents.length === 0 &&(
                                            <tr>
                                                <td colSpan="5" className='text-center'>
                                                    No students found.
                                                </td>
                                            </tr>
                                        )}

                                        {/* Display Filtered Student Details in Table Rows */}
                                        {!isLoading && !error && filteredStudents.map((student, index) => (
                                            <tr key={student.id}>
                                                <td>{index + 1}</td>
                                                <td>{student.fullname}</td>
                                                <td>{student.username}</td>
                                                <td>{student.email}</td>
                                                <td>{student.department}</td>
                                            </tr>
                                        ))}
                                    </tbody>

                                </table>
                            </div>

                        </div>


                </section>

                {/* Footer */}
                <footer className="teacher-footer">
                    © 2026 Student Management System. All rights reserved.
                </footer>

            </main>

        </div>
    );
}

export default TeacherProfile;
