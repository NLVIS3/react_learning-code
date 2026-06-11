import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Dashboard from './Dashboard/Dashboard'
import Demo from './Dashboard/Demo'
import { Navigate, Route, Routes } from 'react-router-dom'
import PrivateRoute from './Dashboard/PrivateRoute'
import Unauthorized from './Dashboard/Unauthorized'
import RoleRoute from './Dashboard/RoleRoute'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === true
  );

  return (
    // <Routes>
    //   <Route path="/" element={<Navigate to="/login" />} />
    //   <Route path="/login" element={<Demo  />} />
    //   <Route path="/unauthorized" element={<Unauthorized/>} />
    //   <Route path="/Dashboard" element={
    //     // isLoggedIn ? (<Dashboard onLogOut={() => setIsLoggedIn(false)} />) : (<Navigate to="/login" />)
    //     <RoleRoute isLoggedIn={isLoggedIn} allowedRoles={["admin"]}>
    //       <Dashboard />
    //     </RoleRoute>
    //     } />
    // </Routes>
    <Demo />
  )
}

export default App
