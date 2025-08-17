import React, { useState, useEffect } from "react";
import API from "../api.js";
import "./EmployeeCreate.css"; // Import CSS file

export default function EmployeeCreate() {
  const [forms, setForms] = useState([]);
  const [selectedFormId, setSelectedFormId] = useState("");
  const [formStructure, setFormStructure] = useState(null);
  const [data, setData] = useState({});
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Load available forms
  useEffect(() => {
    API.get("/api/forms/")
      .then((res) => setForms(res.data.results || res.data))
      .catch((err) => console.error("Error fetching forms:", err));
  }, []);

  // Load selected form structure
  useEffect(() => {
    if (selectedFormId) {
      const form = forms.find((f) => f.id === parseInt(selectedFormId));
      if (form) {
        setFormStructure(form);
        setData({});
      }
    }
  }, [selectedFormId, forms]);

  // Handle input changes
  const handleChange = (label, value) => {
    setData((prev) => ({ ...prev, [label]: value }));
  };

  // Submit employee data
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/api/employees/", { form: selectedFormId, data });
      setMessage("✅ Employee created successfully");
      setError("");
      setData({});
      setSelectedFormId("");
    } catch (err) {
      console.error("Error creating employee:", err);
      setError("❌ Failed to create employee. Please check inputs.");
    }
  };

  return (
    <div className="employee-create">
      <h2>Create Employee</h2>

      {/* Success/Error messages */}
      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}

      {/* Dropdown for forms */}
      <select
        className="form-select"
        value={selectedFormId}
        onChange={(e) => setSelectedFormId(e.target.value)}
      >
        <option value="">Select Form</option>
        {forms.map((f) => (
          <option key={f.id} value={f.id}>
            {f.name}
          </option>
        ))}
      </select>

      {/* Dynamic fields */}
      {formStructure && (
        <form onSubmit={handleSubmit}>
          {formStructure.fields.map((field, idx) => (
            <div className="form-group" key={idx}>
              <label className="form-label">{field.label}</label>
              {field.type === "boolean" ? (
                <input
                  type="checkbox"
                  className="form-checkbox"
                  checked={!!data[field.label]}
                  onChange={(e) => handleChange(field.label, e.target.checked)}
                />
              ) : (
                <input
                  type={field.type || "text"}
                  className="form-input"
                  value={data[field.label] || ""}
                  onChange={(e) => handleChange(field.label, e.target.value)}
                />
              )}
            </div>
          ))}

          <button type="submit" className="submit-btn">
            Submit
          </button>
        </form>
      )}
    </div>
  );
}

