import React, { useState, useEffect } from "react";
import API from "../api";
import "./EmployeeList.css";

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    const res = await API.get("/api/employees/");
    setEmployees(res.data.results || res.data);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      await API.delete(`/api/employees/${id}/`);
      fetchEmployees();
    }
  };

  const handleEditOpen = (emp) => {
    setEditingEmployee(emp);
    setEditData(emp.data);
  };

  const handleEditChange = (field, value) => {
    setEditData({ ...editData, [field]: value });
  };

  const handleEditSave = async () => {
    if (!editingEmployee) return;
    await API.put(`/api/employees/${editingEmployee.id}/`, {
      form: editingEmployee.form,
      data: editData,
    });
    setEditingEmployee(null);
    fetchEmployees();
  };

  const filteredEmployees = employees.filter((emp) =>
    Object.values(emp.data)
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="employee-container">
      <h2 className="employee-title">Employee Management</h2>

      {/* Search */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Search employees..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="employee-main">
        {/* Employee Table */}
        <div className="employee-table-wrapper">
          <table className="employee-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Form</th>
                <th>Details</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.length === 0 ? (
                <tr>
                  <td colSpan="4" className="no-data">
                    No employees found.
                  </td>
                </tr>
              ) : (
                filteredEmployees.map((emp) => (
                  <tr key={emp.id}>
                    <td>{emp.id}</td>
                    <td>{emp.form}</td>
                    <td>
                      {Object.entries(emp.data).map(([key, value]) => (
                        <div key={key}>
                          <span className="font-semibold">{key}:</span>{" "}
                          {String(value)}
                        </div>
                      ))}
                    </td>
                    <td>
                      <button
                        onClick={() => handleEditOpen(emp)}
                        className="btn-edit"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(emp.id)}
                        className="btn-delete"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Side Edit Panel */}
        {editingEmployee && (
          <div className="edit-panel">
            <h3>Edit Employee</h3>
            {Object.entries(editData).map(([field, value]) => (
              <div key={field} className="edit-field">
                <label>{field}</label>
                <input
                  type="text"
                  value={value}
                  onChange={(e) => handleEditChange(field, e.target.value)}
                />
              </div>
            ))}
            <div className="edit-actions">
              <button
                onClick={() => setEditingEmployee(null)}
                className="btn-cancel"
              >
                Cancel
              </button>
              <button onClick={handleEditSave} className="btn-save">
                Save
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}






// import React, { useState, useEffect } from "react";
// import API from "../api";
// import "./EmployeeList.css";
// import "./EmployeeList.css";

// export default function EmployeeList() {
//   const [employees, setEmployees] = useState([]);
//   const [search, setSearch] = useState("");
//   const [editingEmployee, setEditingEmployee] = useState(null);
//   const [editData, setEditData] = useState({});

//   useEffect(() => {
//     fetchEmployees();
//   }, []);

//   const fetchEmployees = async () => {
//     const res = await API.get("/api/employees/");
//     setEmployees(res.data.results || res.data);
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this employee?")) {
//       await API.delete(`/api/employees/${id}/`);
//       fetchEmployees();
//     }
//   };

//   const handleEditOpen = (emp) => {
//     setEditingEmployee(emp);
//     setEditData(emp.data); // Pre-fill with existing employee data
//   };

//   const handleEditChange = (field, value) => {
//     setEditData({ ...editData, [field]: value });
//   };

//   const handleEditSave = async () => {
//     if (!editingEmployee) return;
//     await API.put(`/api/employees/${editingEmployee.id}/`, {
//       form: editingEmployee.form,
//       data: editData,
//     });
//     setEditingEmployee(null);
//     fetchEmployees();
//   };

//   // ✅ Client-side search filter
//   const filteredEmployees = employees.filter((emp) =>
//     Object.values(emp.data)
//       .join(" ")
//       .toLowerCase()
//       .includes(search.toLowerCase())
//   );

//   return (
//     <div className="employee-container">
//       <h2 className="employee-title">Employee Management</h2>

//       {/* 🔍 Search */}
//       <div className="search-box">
//         <input
//           type="text"
//           placeholder="Search employees..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="search-input"
//         />
//       </div>

//       {/* Employee Table */}
//       <div className="employee-table">
//         <table className="min-w-full border-collapse">
//           <thead className="employee-thead">
//             <tr>
//               <th className="employee-th">ID</th>
//               <th className="employee-th">Form</th>
//               <th className="employee-th">Details</th>
//               <th className="employee-th">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filteredEmployees.length === 0 ? (
//               <tr>
//                 <td colSpan="4" className="no-data">
//                   No employees found.
//                 </td>
//               </tr>
//             ) : (
//               filteredEmployees.map((emp) => (
//                 <tr key={emp.id} className="employee-tr">
//                   <td className="employee-td">{emp.id}</td>
//                   <td className="employee-td">{emp.form}</td>
//                   <td className="employee-td">
//                     {Object.entries(emp.data).map(([key, value]) => (
//                       <div key={key}>
//                         <span className="font-semibold">{key}:</span>{" "}
//                         {String(value)}
//                       </div>
//                     ))}
//                   </td>
//                   <td className="employee-td">
//                     <button
//                       onClick={() => handleEditOpen(emp)}
//                       className="btn-edit"
//                     >
//                       Edit
//                     </button>
//                     <button
//                       onClick={() => handleDelete(emp.id)}
//                       className="btn-delete"
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* ✏️ Edit Modal */}
//       {editingEmployee && (
//         <div className="modal-overlay">
//           <div className="modal-content">
//             <h3 className="modal-title">Edit Employee</h3>
//             {Object.entries(editData).map(([field, value]) => (
//               <div key={field} className="modal-field">
//                 <label className="modal-label">{field}</label>
//                 <input
//                   type="text"
//                   value={value}
//                   onChange={(e) => handleEditChange(field, e.target.value)}
//                   className="modal-input"
//                 />
//               </div>
//             ))}
//             <div className="modal-actions">
//               <button
//                 onClick={() => setEditingEmployee(null)}
//                 className="btn-cancel"
//               >
//                 Cancel
//               </button>
//               <button onClick={handleEditSave} className="btn-save">
//                 Save
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }


