
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import "./ChangePassword.css"; // Separate styling

export default function ChangePassword() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    old_password: "",
    new_password: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.put("/api/auth/change-password/", form);
      setMessage("Password changed successfully. Redirecting...");
      setError("");
      setForm({ old_password: "", new_password: "" });

      setTimeout(() => {
        localStorage.clear();
        navigate("/login");
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.old_password || "Error changing password.");
    }
  };

  return (
    <div className="change-password-page">
      <div className="change-password-card">
        <h2>Change Password</h2>
        {message && <p className="success-msg">{message}</p>}
        {error && <p className="error-msg">{error}</p>}
        <form onSubmit={handleSubmit}>
          <input
            type="password"
            name="old_password"
            placeholder="Current Password"
            value={form.old_password}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="new_password"
            placeholder="New Password"
            value={form.new_password}
            onChange={handleChange}
            required
          />
          <button type="submit">Update Password</button>
        </form>
      </div>
    </div>
  );
}
