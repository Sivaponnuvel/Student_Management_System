import { useState } from 'react'
import Home from './pages/Home'
import Register from './pages/Register'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import StudentRegister from './pages/StudentRegister'
import Login from './pages/Login'
import TeacherRegister from './pages/TeacherRegister'
import StudentProfile from './pages/StudentProfile'
import TeacherProfile from './pages/TeacherProfile'


function App() {
  return(
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/register' element={<Register />}/>
        <Route path='/student/register' element={<StudentRegister />}/>
        <Route path='/teacher/register' element={<TeacherRegister />}/>
        <Route path='/login' element={<Login />}/>
        <Route path="/student/profile" element={<StudentProfile />} />
        <Route path="/teacher/profile" element={<TeacherProfile />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
