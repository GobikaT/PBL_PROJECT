import React, { useState } from "react";
import "../styles/Register.css";

function RegisterPage({ goToLogin }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
    phone: "",
    employee_code: "",
  });

  // handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // simple validation
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match ❌");
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role,
          employee_code: formData.employee_code,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Registered successfully ✅");
        goToLogin(); // go back to login
      } else {
        alert(data.message || "Registration failed ❌");
      }
    } catch (error) {
      console.error(error);
      alert("Server error ❌");
    }
  };

  return (
    <div className="register-card">
      <h2>Create Account ✨</h2>
      <p className="subtitle">Fill all details to continue</p>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Full Name" onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
        <input name="confirmPassword" type="password" placeholder="Confirm Password" onChange={handleChange} required />

        <select name="role" onChange={handleChange} required>
          <option value="">Select Role</option>
          <option value="employee">Employee</option>
          <option value="manager">Manager</option>
        </select>

        <input name="phone" placeholder="Phone Number" onChange={handleChange} required />
        <input name="employee_code" placeholder="Employee Code" onChange={handleChange} required />

        <button type="submit">Register</button>
      </form>

      <p className="register-text">
        Already have an account?{" "}
        <span onClick={goToLogin}>Login</span>
      </p>
    </div>
  );
}

export default RegisterPage;