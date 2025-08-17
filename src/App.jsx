
import React from 'react';
import { Routes, Route, Link, Navigate } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Profile from './pages/Profile.jsx';
import FormBuilder from './pages/FormBuilder.jsx';
import EmployeeCreate from './pages/EmployeeCreate.jsx';
import EmployeeList from './pages/EmployeeList.jsx';
import Home from './pages/Home.jsx';
import ChangePassword from "./pages/ChangePassword.jsx";

function App() {
  const isAuth = !!localStorage.getItem('access');

  return (
    <>
      {/* <nav className="navbar">
        <Link to="/" className="nav-link">Home</Link>
        {isAuth ? (
          <>
            <Link to="/profile" className="nav-link">Profile</Link>
            <Link to="/forms" className="nav-link">Form Builder</Link>
            <Link to="/employees/create" className="nav-link">Add Employee</Link>
            <Link to="/employees" className="nav-link">Employees</Link>
            <button
              className="logout-btn"
              onClick={() => { localStorage.clear(); window.location = '/'; }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/register" className="nav-link">Register</Link>
          </>
        )}
      </nav> */}
  <nav style={{
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "10px 20px",
  backgroundColor: "#222",
  color: "white"
}}>
  <div style={{ display: "flex", gap: "15px" }}>
    <Link to="/" style={{ color: "white", textDecoration: "none" }}>Home</Link>
    {isAuth ? (
      <>
        <Link to="/profile" style={{ color: "white", textDecoration: "none" }}>Profile</Link>
        <Link to="/forms" style={{ color: "white", textDecoration: "none" }}>Form Builder</Link>
        <Link to="/employees/create" style={{ color: "white", textDecoration: "none" }}>Add Employee</Link>
        <Link to="/employees" style={{ color: "white", textDecoration: "none" }}>Employees</Link>
      </>
    ) : (
      <>
        <Link to="/login" style={{ color: "white", textDecoration: "none" }}>Login</Link>
        <Link to="/register" style={{ color: "white", textDecoration: "none" }}>Register</Link>
      </>
    )}
  </div>

  {isAuth && (
    <button
      style={{
        backgroundColor: "#ff4b5c",
        color: "white",
        border: "none",
        padding: "8px 14px",
        borderRadius: "5px",
        fontSize: "14px",
        cursor: "pointer"
      }}
      onMouseOver={(e) => (e.target.style.backgroundColor = "#d43f4a")}
      onMouseOut={(e) => (e.target.style.backgroundColor = "#ff4b5c")}
      onClick={() => { localStorage.clear(); window.location = '/'; }}
    >
      Logout
    </button>
  )}
</nav>



      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={isAuth ? <Profile /> : <Navigate to="/login" />} />
          <Route path="/change-password" element={isAuth ? <ChangePassword /> : <Navigate to="/login" />} />
          <Route path="/forms" element={isAuth ? <FormBuilder /> : <Navigate to="/login" />} />
          <Route path="/employees/create" element={isAuth ? <EmployeeCreate /> : <Navigate to="/login" />} />
          <Route path="/employees" element={isAuth ? <EmployeeList /> : <Navigate to="/login" />} />
        </Routes>
      </div>
    </>
  );
}



export default App;
