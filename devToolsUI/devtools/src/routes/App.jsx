import { useState } from 'react'
import LoginDiv from '../pages/login/LoginDiv'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Dashboard from '../pages/DashBoard/DashBoard'
import MainLayout from '../layout/MainLayout'
import 'bootstrap/dist/css/bootstrap.min.css';
import ApiRunner from '../pages/ApiRunner/ApiRunner'

function App() {


  return (

<BrowserRouter>
    <Routes>
        {/* Login page */}
        <Route path="/login" element={<LoginDiv />} />

        {/* Dashboard and other pages with sidebar */}
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/apirunner" element={<ApiRunner/>} />
        </Route>

        {/* Default page */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        
      </Routes>
</BrowserRouter>
  )
}

export default App

