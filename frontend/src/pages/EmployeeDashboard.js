import React, { useState, useEffect } from "react";
import { Bar } from "react-chartjs-2";
import "chart.js/auto";
import "../styles/Dashboard.css";

function EmployeeDashboard() {
  const [showPopup, setShowPopup] = useState(false);

  const [formData, setFormData] = useState({
    manager_code: "",
    project_name: "",
    task_description: "",
    hours_worked: "",
  });

  const [timesheets, setTimesheets] = useState([]);
  const [filter, setFilter] = useState("pending");

  // ✅ FETCH TIMESHEETS
  const fetchTimesheets = async () => {
    try {
      const response = await fetch(
        "http://127.0.0.1:5000/api/timesheet/my-timesheets",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (response.status === 401) {
        localStorage.clear();
        window.location.href = "/";
        return;
      }

      const data = await response.json();
      console.log("Employee API data:", data);

      setTimesheets(data);
    } catch (error) {
      console.error("FETCH ERROR:", error);
      alert("Backend not running ❌");
    }
  };

  useEffect(() => {
    fetchTimesheets();
  }, []);

  // ✅ FILTER
  const filteredTimesheets = timesheets.filter(
    (t) => t.status && t.status.toLowerCase() === filter
  );

  // ✅ GRAPH (APPROVED ONLY)
  const approvedData = timesheets.filter(
    (t) => t.status && t.status.toLowerCase() === "approved"
  );

  const groupedData = {};

  approvedData.forEach((t) => {
    const date = t.date ? t.date.split("T")[0] : "No Date";
    if (!groupedData[date]) {
      groupedData[date] = 0;
    }
    groupedData[date] += t.hours_worked;
  });

  const chartData = {
    labels:
      Object.keys(groupedData).length > 0
        ? Object.keys(groupedData)
        : ["No Data"],
    datasets: [
      {
        label: "Hours Worked",
        data: Object.values(groupedData),
      },
    ],
  };

  // ✅ INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ SUBMIT
  const handleSubmit = async () => {
    if (
      !formData.manager_code.trim() ||
      !formData.project_name.trim() ||
      !formData.task_description.trim() ||
      !formData.hours_worked.trim()
    ) {
      alert("Please fill all fields ❗");
      return;
    }

    try {
      const response = await fetch(
        "http://127.0.0.1:5000/api/timesheet/create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            manager_code: formData.manager_code,
            project_name: formData.project_name,
            task_description: formData.task_description,
            hours_worked: Number(formData.hours_worked),
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Timesheet created ✅");

        setFormData({
          manager_code: "",
          project_name: "",
          task_description: "",
          hours_worked: "",
        });

        setShowPopup(false);

        fetchTimesheets(); // 🔥 refresh
      } else {
        alert(data.message || "Failed ❌");
      }
    } catch (error) {
      console.error(error);
      alert("Server error ❌");
    }
  };

  return (
    <div className="dashboard">
      {/* SIDEBAR */}
      <div className="sidebar">
        <h2>Timesheet</h2>
        <ul>
          <li>Dashboard</li>
          <li>My Timesheets</li>
          <li>History</li>
        </ul>
      </div>

      {/* MAIN */}
      <div className="main">
        {/* LOGOUT */}
        <button
          onClick={() => {
            localStorage.clear();
            window.location.reload();
          }}
          style={{
            position: "absolute",
            top: "20px",
            right: "20px",
            background: "red",
            color: "white",
            border: "none",
            padding: "10px 15px",
            borderRadius: "10px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>

        <h1>Welcome 👋</h1>

        {/* GRAPH */}
        <h2>Work Overview 📊</h2>
        <div className="chart-box">
          <Bar data={chartData} options={{ maintainAspectRatio: false }} />
        </div>

        {/* FILTER + CREATE */}
        <div className="top-bar">
          <div className="filter-buttons">
            <button onClick={() => setFilter("pending")}>Pending</button>
            <button onClick={() => setFilter("approved")}>Approved</button>
            <button onClick={() => setFilter("rejected")}>Rejected</button>
          </div>

          <button className="create-btn" onClick={() => setShowPopup(true)}>
            + Create
          </button>
        </div>

        {/* CARDS */}
        <h2 style={{ marginTop: "30px" }}>My Timesheets</h2>

        <div className="timesheet-cards">
          {filteredTimesheets.length === 0 ? (
            <p>No data found</p>
          ) : (
            filteredTimesheets.map((t, index) => (
              <div className="card" key={index}>
                <p><strong>Project:</strong> {t.project_name}</p>
                <p><strong>Hours:</strong> {t.hours_worked}</p>

                <p className={t.status}>
                  <strong>Status:</strong> {t.status}
                </p>

                {t.status === "rejected" && (
                  <p style={{ color: "red" }}>
                    <strong>Reason:</strong> {t.rejection_reason || "No reason provided"}
                  </p>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* POPUP */}
      {showPopup && (
        <div className="popup">
          <div className="popup-content">
            <h2>Create Timesheet</h2>

            <input name="manager_code" placeholder="Manager Code" value={formData.manager_code} onChange={handleChange} />
            <input name="project_name" placeholder="Project Name" value={formData.project_name} onChange={handleChange} />
            <input name="task_description" placeholder="Task Description" value={formData.task_description} onChange={handleChange} />
            <input type="number" name="hours_worked" placeholder="Hours Worked" value={formData.hours_worked} onChange={handleChange} />

            <div className="popup-buttons">
              <button onClick={handleSubmit}>Submit</button>
              <button onClick={() => setShowPopup(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default EmployeeDashboard;