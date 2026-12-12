
import React, { useEffect, useState } from 'react';
import '../styles/StudentProfile.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function StudentProfile() {

    // navigate between pages
    const navigate = useNavigate();

    // get the logged-in student details from localStorage
    const student = JSON.parse(localStorage.getItem("student") || "null");
    // capitalize the first letter of a text
    const capitalize = (text) => {
        return text?.charAt(0).toUpperCase() + text?.slice(1);
    };

    // store the department list
    const [departments, setDepartments] = useState([]);

    // store the selected department ID
    const [selectedDepartment, setSelectedDepartment] = useState("");
    
    // check whether the student has already selected a department
    const [hasDepartment, setHasDepartment] = useState(false);
    
    // store department success and error messages
    const [departmentMessage, setDepartmentMessage] = useState("");
    
    // control the department edit mode
    const [isEditingDepartment, setIsEditingDepartment] = useState(false);
    
    // store the originally selected department ID
    const [originalDepartment, setOriginalDepartment] = useState("");
    
    // store the confirmation checkbox status
    const [isConfirmed, setIsConfirmed] = useState(false);

    // fetch all available departments from the backend
    const fetchDepartments = async () => {
        try {
            const departmentResponse = await axios.get(
                "http://127.0.0.1:8000/api/departments/"
            );

            // update the department list
            setDepartments(departmentResponse.data);
            
        } catch (error) {
            console.log("Error fetching departments:", error);
        }
    };

    // fetch the department already selected by the logged-in student
    const fetchStudentDepartment = async () => {
        try {
            const studentDepartmentResponse = await axios.get(
                "http://127.0.0.1:8000/api/departments/student/department/",
                {
                    params: {
                        student_id : student.id
                    }
                }
            );

            // store the selected department ID
            setSelectedDepartment(studentDepartmentResponse.data.department);
            // store the original department ID for comparison
            setOriginalDepartment(studentDepartmentResponse.data.department);
            // indicate that the student already has a department
            setHasDepartment(true);

        } catch (error) {
            // check whether the student has not selected a department
            if(error.response?.status === 404){
                setSelectedDepartment("");
                setHasDepartment(false);
            }
            else{
                console.log("Error fetching student department:", error);
            }
        }
    };

    // handle department submission and update
    const handleDepartmentSubmit = async () => {
        // validate whether a department is selected
        if (!selectedDepartment){
            setDepartmentMessage("Please select a department.");
            return;
        }

        // check whether the student selected the same department again
        if (hasDepartment && Number(selectedDepartment) === Number(originalDepartment)) {
            setDepartmentMessage("You have already selected this department.");
            return;
        }

        // prepare department data to send to the backend
        const departmentData = {
            student: student.id,
            department: selectedDepartment
        };

        try {
            
            let response;

            // update the existing department using PUT
            if (hasDepartment){
                response = await axios.put(
                    "http://127.0.0.1:8000/api/departments/student/department/",
                    departmentData
                );
            } 
            // save the department for the first time using POST
            else{
                response = await axios.post(
                    "http://127.0.0.1:8000/api/departments/student/department/",
                    departmentData
                );
            }

            setHasDepartment(true);
            setOriginalDepartment(selectedDepartment);
            setIsEditingDepartment(false);
            setIsConfirmed(false);
            setDepartmentMessage(response.data.message);
        } catch (error) {
            console.log("Error saving department:", error);

            setDepartmentMessage(
                error.response?.data?.message || "Department selection failed."
            );
        }
    }

    // fetch departments when the student profile page loads
    useEffect(() => {
        fetchDepartments();
        fetchStudentDepartment();
    }, []);

    // automatically clear the department message after 2 seconds
    useEffect(() => {
        if (departmentMessage) {
            const timer = setTimeout(() => {
                setDepartmentMessage("");
            }, 2000);

            // clear the timer when the message changes or component unmounts
            return () => clearTimeout(timer);
        }
    }, [departmentMessage])

    // handle student logout
    const handleLogout = () => {
        // remove student details from localStorage
        localStorage.removeItem('student');
        navigate("/login")
    }

    return (
        <div className="student-dashboard">

            {/* Sidebar */}

            <aside className="student-sidebar">

                <div className="sidebar-brand">
                    <i className="bi bi-mortarboard-fill"></i>
                    <span>Student Portal</span>
                </div>

                <div className="sidebar-profile">
                    <div className="sidebar-avatar">
                        <i className="bi bi-person-fill"></i>
                    </div>

                    <h5>{capitalize(student.fullname)}</h5>
                    <p>Student</p>
                </div>

                <nav className="sidebar-nav">

                    <a href="#profile" className="sidebar-link active">
                        <i className="bi bi-person-circle"></i>
                        <span>My Profile</span>
                    </a>

                    <a href="#department" className="sidebar-link">
                        <i className="bi bi-building"></i>
                        <span>My Department</span>
                    </a>

                </nav>

                <div className="sidebar-bottom">
                    <button type='button' className="sidebar-link logout-link" onClick={handleLogout}>
                        <i className="bi bi-box-arrow-left"></i>
                        <span>Logout</span>
                    </button>
                </div>

            </aside>


            {/* Main Content */}

            <main className="student-main-content">

                {/* Top Header */}

                <header className="student-topbar">
                    <div>
                        <h4>Student Dashboard</h4>
                        <p>Welcome back, {capitalize(student.fullname)}!</p>
                    </div>

                    <div className="topbar-user">
                        <i className="bi bi-person-circle"></i>
                        <span>{student.username}</span>
                    </div>
                </header>


                {/* Profile Section */}

                <section className="student-content">

                    <div className="page-heading" id="profile">
                        <h3>My Profile</h3>
                        <p>View your personal information and academic details.</p>
                    </div>


                    {/* Profile Card */}

                    <div className="student-profile-card">

                        <div className="profile-banner"></div>

                        <div className="profile-main-info">

                            <div className="profile-avatar">
                                <i className="bi bi-person-fill"></i>
                            </div>

                            <div className="profile-name">
                                <h4>{capitalize(student.fullname)}</h4>
                                <p>
                                    <i className="bi bi-person-badge"></i>
                                    {student.username}
                                </p>
                            </div>

                            <span className="student-status">
                                <i className="bi bi-check-circle-fill"></i>
                                Active Student
                            </span>

                        </div>


                        {/* Personal Information */}

                        <div className="profile-details">

                            <div className="section-title">
                                <i className="bi bi-person-lines-fill"></i>
                                <h5>Personal Information</h5>
                            </div>

                            <div className="profile-info-grid">

                                <div className="info-item">
                                    <label>Full Name</label>
                                    <p>{capitalize(student.fullname)}</p>
                                </div>

                                <div className="info-item">
                                    <label>Username</label>
                                    <p>{student.username}</p>
                                </div>

                                <div className="info-item">
                                    <label>Father's Name</label>
                                    <p>{capitalize(student.fathername)}</p>
                                </div>

                                <div className="info-item">
                                    <label>Mother's Name</label>
                                    <p>{capitalize(student.mothername)}</p>
                                </div>

                                <div className="info-item">
                                    <label>Email Address</label>
                                    <p>{student.email}</p>
                                </div>

                                <div className="info-item">
                                    <label>Date of Birth</label>
                                    <p>{student.dob}</p>
                                </div>

                                <div className="info-item">
                                    <label>Gender</label>
                                    <p>{capitalize(student.gender)}</p>
                                </div>

                            </div>

                        </div>

                    </div>


                    {/* Department Section */}

                    <div className="department-card" id="department">

                        <div className="section-title">
                            <i className="bi bi-building"></i>
                            <h5>Department Selection</h5>
                        </div>

                        <div className="department-content">

                            <div className="department-icon">
                                <i className="bi bi-mortarboard-fill"></i>
                            </div>

                            <div className="department-info">
                                <label>Your Department</label>

                                {hasDepartment && !isEditingDepartment ? (
                                    <div>
                                        <p>{departments.find ((department) => department.id === Number(selectedDepartment))?.name || "Loading Department..." }</p>

                                        <button type='button' className='btn btn-primary' onClick={() => {setIsEditingDepartment(true); setIsConfirmed(false); setDepartmentMessage("");}}><i className="bi bi-pencil-square"></i>   Edit Department</button>
                                    </div>
                                ) : (
                                    <>
                                        <select className="form-select department-select" value={selectedDepartment} onChange={(e) => {setSelectedDepartment(e.target.value); setIsConfirmed(false); setDepartmentMessage("")}}>
                                            <option value="" disabled>
                                                Choose your department
                                            </option>

                                            {departments.map((department) => (
                                                <option key={department.id} value={department.id}>
                                                    {department.name} ({department.section})
                                                </option>
                                            ))}
                                        </select>

                                        <p className="department-hint">Please select your academic department</p>
                                    </>
                                )}

                            </div>

                            {(!hasDepartment || isEditingDepartment) && (
                                <div className="form-check department-confirmation">
                                    <input
                                        type="checkbox"
                                        className="form-check-input"
                                        id="departmentConfirmation"
                                        checked={isConfirmed}
                                        onChange={(e) => setIsConfirmed(e.target.checked)}
                                    />

                                    <label
                                        className="form-check-label"
                                        htmlFor="departmentConfirmation"
                                    >
                                        I confirm the department details are correct.
                                    </label>
                                </div>
                            )}
                            
                            {(!hasDepartment || isEditingDepartment) && (
                                <div className="department-actions">
                                    <button className="btn save-department-btn" type="button" onClick={handleDepartmentSubmit} disabled={!isConfirmed || !selectedDepartment}>
                                        <i className="bi bi-check-lg"></i>
                                        {hasDepartment ? "Update": "Submit"}
                                    </button>
                                    {hasDepartment && isEditingDepartment && (
                                        <button type='button' className="btn btn-secondary" onClick={() => {
                                            setIsEditingDepartment(false);
                                            fetchStudentDepartment();
                                            setDepartmentMessage("");
                                        }}>
                                            Cancel
                                        </button>
                                    )}
                                </div>
                            )}

                            {departmentMessage && (
                                <div className="department-message" role="status">
                                    <i className="bi bi-info-circle-fill"></i>
                                    <span>{departmentMessage}</span>
                                </div>
                            )}

                        </div>

                    </div>

                </section>

                <footer className="student-footer">
                    © 2026 Student Management System. All rights reserved.
                </footer>

            </main>

        </div>
    );
}

export default StudentProfile;
