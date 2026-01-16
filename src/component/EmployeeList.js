import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import EmployeeService from "../services/EmployeeService";
import "./Employee.css";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Backend available hai to use karo, nahi to mock data
    EmployeeService.getEmployees()
      .then(res => setEmployees(res.data))
      .catch(() =>
        setEmployees([
          { id: 1, name: "Test Employee", email: "test@example.com", department: "IT" }
        ])
      );
  }, []);

  const deleteEmployee = (id) => {
    EmployeeService.deleteEmployee(id)
      .then(() => setEmployees(employees.filter(emp => emp.id !== id)))
      .catch(() => alert("Backend not available, cannot delete"));
  };

  return (
    <div className="container">
      <h2>Employee List</h2>
      <button className="add-btn" onClick={() => navigate("/add")}>Add Employee</button>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp.id}>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.department}</td>
              <td>
                <button className="edit-btn" onClick={() => navigate(`/update/${emp.id}`)}>Edit</button>
                <button className="delete-btn" onClick={() => deleteEmployee(emp.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeList;


