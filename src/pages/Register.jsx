
import React, { useState } from 'react';
import API from '../api.js';
import './Register.css';

export default function Register() {
  const [form, setForm] = useState({
    username: '',
    email: '',
    first_name: '',
    last_name: '',
    phone: '',
    department: '',
    password: '',
    password2: '',
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post('/api/auth/register/', form); // ✅ Send JSON directly
      alert('Registration successful! You can now log in.');
      window.location = '/login';
    } catch (err) {
      setError('Registration failed. Please check your inputs.');
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">
        <h2>Create Account</h2>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <input name="username" placeholder="Username" onChange={handleChange} required />
          <input name="email" placeholder="Email" type="email" onChange={handleChange} required />
          <input name="first_name" placeholder="First Name" onChange={handleChange} />
          <input name="last_name" placeholder="Last Name" onChange={handleChange} />
          <input name="phone" placeholder="Phone Number" onChange={handleChange} />
          <input name="department" placeholder="Department" onChange={handleChange} />
          <input name="password" placeholder="Password" type="password" onChange={handleChange} required />
          <input name="password2" placeholder="Confirm Password" type="password" onChange={handleChange} required />
          <button type="submit">Register</button>
        </form>
      </div>
    </div>
  );
}
