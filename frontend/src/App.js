import React from "react";
import LoginPage from "./pages/LoginPage";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";

function App() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // ✅ If NOT logged in → show login page
  if (!token) {
    return <LoginPage />;
  }

  // ✅ If logged in → show based on role
  if (role === "manager") {
    return <ManagerDashboard />;
  }

  return <EmployeeDashboard />;
}

export default App;