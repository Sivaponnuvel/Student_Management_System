# 🎓 Student Management System – Full Stack Project

## 📌 Project Description

This is a **Student Management System** web application built using **React.js, Django REST Framework, and MySQL**.

The project provides a platform for managing student and teacher information. Students can register, log in, view their personal profiles, and select or update their departments. Teachers can register, log in, view their profiles, and access all registered students with department-based filtering.

It integrates a React frontend with a Django REST API to manage student records, teacher information, and department assignments.

---

## 🚀 Features

### 📝 Student Registration
* Student registration with username, full name, father's name, mother's name, email, date of birth, gender, and password
* Form validation using required fields
* Registration API integration with Django REST Framework
* Display registration success and error messages
* Unique username and email validation

### 👨‍🏫 Teacher Registration
* Teacher registration with username, full name, email, date of birth, gender, teaching subject, and password
* Subject selection from available subjects
* Registration API integration with Django REST Framework
* Display registration success and error messages
* Unique username and email validation

### 🔐 Student & Teacher Login
* Login using username and password
* Role-based login for Students and Teachers
* Separate login API endpoints for students and teachers
* Store logged-in user details in `localStorage`
* Redirect students to the Student Profile page
* Redirect teachers to the Teacher Dashboard
* Display login success and error messages

### 👤 Student Profile
* Display student personal information
* Show username, email, date of birth, gender, father's name, and mother's name
* Fetch available departments dynamically from the Django REST API
* Select a department using a dropdown
* Save department selection to the database
* Update an already selected department
* Display department selection status
* Student logout functionality

### 👨‍🏫 Teacher Profile
* Display teacher personal information
* Show username, email, date of birth, gender, and teaching subject
* Display teacher dashboard with sidebar navigation
* Teacher logout functionality

### 👥 All Students Management
* Fetch all registered students from the Django REST API
* Display student details in a table
* Show student name, username, email, and department
* Display student serial numbers
* Handle loading and API error messages
* Display a message when no students are available

### 🔍 Department-Based Student Filtering
* Filter students by department
* View all students using the All Department option
* Filter students from Science, Commerce, and Arts departments
* View students without an assigned department
* Update the student table dynamically based on the selected department

### 🧭 Navigation
* Page navigation using React Router DOM
* Separate registration pages for students and teachers
* Role-based dashboard navigation
* Sidebar navigation for profile and student sections
* Logout and login page navigation

---

## 🛠️ Technologies Used

* React.js
* Vite
* JavaScript
* Bootstrap 
* Bootstrap Icons
* React Router DOM
* Axios
* Python
* Django
* Django REST Framework
* MySQL
* HTML5
* CSS3
* Git and GitHub
* Postman

---

## 🗄️ Database

MySQL is used as the relational database for storing student, teacher, and department information.

The project uses Django models and Django REST Framework serializers to manage database operations.

Main data entities include:

* `Register` – Stores student registration and personal information
* `TeacherRegister` – Stores teacher registration and personal information
* `Department` – Stores department names and section details
* `StudentDepartment` – Maintains the relationship between students and their selected departments

Each student can select one department, while a department can be assigned to multiple students.

---

## 🔄 REST API Operations

### Create (POST)
* Register a new student
* Register a new teacher
* Assign a department to a student

### Read (GET)
* Retrieve student information during login
* Retrieve teacher information during login
* Fetch all available departments
* Fetch a student's selected department
* Retrieve all registered students

### Update (PUT)
* Update a student's department selection

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/student/register/` | Register a new student |
| POST | `/api/student/login/` | Student login |
| POST | `/api/teacher/register/` | Register a new teacher |
| POST | `/api/teacher/login/` | Teacher login |
| GET | `/api/departments/` | Retrieve all departments |
| GET | `/api/departments/student/department/` | Retrieve student's department |
| POST | `/api/departments/student/department/` | Assign a department to a student |
| PUT | `/api/departments/student/department/` | Update student's department |
| GET | `/api/teacher/students/` | Retrieve all registered students |

*Note: The student department GET endpoint requires a `student_id` query parameter.*

---

## 🧩 Project Structure

```text
Student_Management_System/
│
├── frontend/
│   ├── public/
│   │   └── icon.png
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── StudentRegister.jsx
│   │   │   ├── TeacherRegister.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── StudentProfile.jsx
│   │   │   └── TeacherProfile.jsx
│   │   │
│   │   ├── styles/
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── backend/
│   ├── accounts/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── ...
│   │
│   ├── departments/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── ...
│   │
│   ├── backend/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── ...
│   │
│   └── manage.py
│
├── env/
├── .gitignore
└── README.md
```

*Note: The project structure is representative. Update folder and file names if your actual project structure differs.*

---

## ▶️ How to Run the Project

### 1. Clone the repository

```bash
git clone https://github.com/Sivaponnuvel/Student_Management_System.git
```

### 2. Open the project folder

```bash
cd Student_Management_System
```

### 3. Create and activate a Python virtual environment

```bash
python -m venv env
```

For Windows PowerShell:

```powershell
.\env\Scripts\Activate.ps1
```

### 4. Install backend dependencies

```bash
pip install django djangorestframework django-cors-headers mysqlclient python-dotenv
```

*Note: Install the appropriate MySQL database driver if your project uses a different one.*

### 5. Configure MySQL

* Create a MySQL database for the project.
* Configure the database name, username, password, host, and port in Django's `settings.py` or environment variables.
* Make sure the MySQL server is running.

### 6. Run database migrations

Navigate to the directory containing `manage.py`:

```bash
cd backend
python manage.py makemigrations
python manage.py migrate
```

### 7. Start the Django backend

```bash
python manage.py runserver
```

Backend URL:

```text
http://127.0.0.1:8000/
```

### 8. Install frontend dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 9. Start the React application

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173/
```

---

## ✨ Key Functionalities

* React Functional Components
* React Hooks (`useState`, `useEffect`)
* Dynamic Routing using React Router DOM
* Role-Based Student and Teacher Login
* Axios API Integration
* REST API Operations (GET, POST, PUT)
* User information storage using `localStorage`
* Django Models and Serializers
* MySQL Database Integration
* Department Assignment and Update
* Dynamic Student Data Fetching
* Department-Based Student Filtering
* Form Validation and API Error Handling
* Loading and Empty-State Handling
* Bootstrap-Based Responsive UI
* Component-Based Architecture
* Frontend and Backend Integration

---

## 📌 Future Improvements

* 🔐 Secure authentication using Django's authentication system
* 🔒 Password hashing and secure credential management
* 🛡️ Protected frontend routes and backend API authorization
* 👤 Student profile editing
* 👨‍🏫 Teacher profile editing
* ➕ Admin dashboard for managing students and teachers
* 🏢 Admin can add, update, and delete departments
* 🔍 Search students by name or username
* 📊 Student statistics and dashboard analytics
* 📥 Export student details to Excel or PDF
* 🧪 Automated API and frontend testing

---

## 🙋‍♂️ Author

**Sivaponnuvel S**

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!
