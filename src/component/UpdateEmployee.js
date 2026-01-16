import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import EmployeeService from "../services/EmployeeService";
import "./Employee.css";

const UpdateEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState({ name: "", email: "", department: "" });

  useEffect(() => {
    EmployeeService.getEmployeeById(id)
      .then(res => setEmployee(res.data))
      .catch(() =>
        setEmployee({ name: "Test Employee", email: "test@example.com", department: "IT" })
      );
  }, [id]);

  const handleChange = (e) => setEmployee({ ...employee, [e.target.name]: e.target.value });

  const updateEmployee = (e) => {
    e.preventDefault();
    EmployeeService.updateEmployee(id, employee)
      .then(() => navigate("/"))
      .catch(() => alert("Backend not available, cannot update"));
  };

  return (
    <div className="form-container">
      <h2>Update Employee</h2>
      <form onSubmit={updateEmployee}>
        <input name="name" value={employee.name} onChange={handleChange} required />
        <input name="email" value={employee.email} onChange={handleChange} required />
        <input name="department" value={employee.department} onChange={handleChange} required />
        <button type="submit">Update</button>
        <button className="cancel-btn" onClick={() => navigate("/")}>Cancel</button>
      </form>
    </div>
  );
};

export default UpdateEmployee;


