import React, { useState, useEffect } from "react";
import "../styles/Dashboard.css";

function ManagerDashboard() {
  const [timesheets, setTimesheets] = useState([]);
  const [filter, setFilter] = useState("pending");

  const [showRejectPopup, setShowRejectPopup] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [reason, setReason] = useState("");

  // ✅ Fetch timesheets
  const fetchTimesheets = async () => {
    try {
      const response = await fetch(
        "http://127.0.0.1:5000/api/timesheet/manager",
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
      setTimesheets(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchTimesheets();
  }, []);

  // ✅ Filter
  const filteredTimesheets = timesheets.filter(
    (t) => t.status.toLowerCase() === filter
  );

  // ✅ Approve
  const handleApprove = async (id) => {
    try {
      const response = await fetch(
        `http://127.0.0.1:5000/api/timesheet/approve/${id}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (response.ok) {
        alert("Approved ✅");
        fetchTimesheets();
      }
    } catch (error) {
      console.error(error);
    }
  };

  // ✅ Open reject popup
  const openReject = (id) => {
    setSelectedId(id);
    setShowRejectPopup(true);
  };

  // ✅ Submit reject
  const handleReject = async () => {
    if (!reason.trim()) {
      alert("Enter reason ❗");
      return;
    }

    try {
      const response = await fetch(
        `http://127.0.0.1:5000/api/timesheet/reject/${selectedId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({ rejection_reason: reason }),
        }
      );

      if (response.ok) {
        alert("Rejected ❌");
        setShowRejectPopup(false);
        setReason("");
        fetchTimesheets();
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="dashboard">
      {/* SIDEBAR */}
      <div className="sidebar">
        <h2>Manager Panel</h2>
        <ul>
          <li>Dashboard</li>
          <li>All Timesheets</li>
        </ul>
      </div>

      {/* MAIN */}
      <div className="main">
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
    cursor: "pointer"
  }}
>
  Logout
</button>
        <h1>Manager Dashboard 👨‍💼</h1>

        {/* FILTER BUTTONS */}
        <div className="top-bar">
          <div className="filter-buttons">
            <button  className="a" onClick={() => setFilter("pending")}>Pending</button>
            <button  className="b" onClick={() => setFilter("approved")}>Approved</button>
            <button  className="c" onClick={() => setFilter("rejected")}>Rejected</button>
          </div>
        </div>

        {/* CARDS */}
        <div className="timesheet-cards">
          {filteredTimesheets.length === 0 ? (
            <p>No data found</p>
          ) : (
            filteredTimesheets.map((t) => (
              <div className="card" key={t.id}>
                <p><strong>Employee:</strong> {t.employee_code}</p>
                <p><strong>Project:</strong> {t.project_name}</p>
                <p><strong>Description:</strong> {t.task_description}</p>
                <p><strong>Hours:</strong> {t.hours_worked}</p>

                {/* ACTION BUTTONS */}
                {t.status === "pending" && (
                  <div style={{ marginTop: "10px" }}>
                    <button
                      onClick={() => handleApprove(t.id)}
                      style={{ background: "green", marginRight: "10px" }}
                    >
                      Approve
                    </button>

                    <button
                      onClick={() => openReject(t.id)}
                      style={{ background: "red" }}
                    >
                      Reject
                    </button>
                  </div>
                )}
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

      {/* REJECT POPUP */}
      {showRejectPopup && (
        <div className="popup">
          <div className="popup-content">
            <h2>Reject Reason</h2>

            <input
              placeholder="Enter reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />

            <div className="popup-buttons">
              <button onClick={handleReject}>Submit</button>
              <button onClick={() => setShowRejectPopup(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ManagerDashboard;