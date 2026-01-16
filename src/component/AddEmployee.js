import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import EmployeeService from "../services/EmployeeService";
import "./Employee.css";

const AddEmployee = () => {
  const [employee, setEmployee] = useState({ name: "", email: "", department: "" });
  const navigate = useNavigate();

  const handleChange = (e) => setEmployee({ ...employee, [e.target.name]: e.target.value });

  const saveEmployee = (e) => {
    e.preventDefault();
    EmployeeService.createEmployee(employee)
      .then(() => navigate("/"))
      .catch(() => alert("Backend not available, cannot save"));
  };

  return (
    <div className="form-container">
      <h2>Add Employee</h2>
      <form onSubmit={saveEmployee}>
        <input name="name" placeholder="Name" onChange={handleChange} required />
        <input name="email" placeholder="Email" onChange={handleChange} required />
        <input name="department" placeholder="Department" onChange={handleChange} required />
        <button type="submit">Save</button>
        <button className="cancel-btn" onClick={() => navigate("/")}>Cancel</button>
      </form>
    </div>
  );
};

export default AddEmployee;

