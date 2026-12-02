

import { useState } from "react";

function LeaveHistory({ leaves, updateStatus, deleteLeave }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredLeaves = leaves.filter((leave) => {
    // 🎯 FIX: Changed 'employeeName' to 'name' to match your state, with an empty string safety fallback
    const employeeName = leave.name || "";
    const matchesSearch = employeeName
      .toLowerCase()
      .includes(search.toLowerCase());

    // 🎯 FIX: Added a fallback check for status just in case
    const currentStatus = leave.status || "Pending";
    const matchesFilter =
      filter === "All" ||
      currentStatus === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="table-card">
      <div className="table-header">
        <h3>Leave History</h3>
      </div>

      {/* Structured inputs container */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          className="time-filter"
          placeholder="Search Employee..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ flex: 1 }}
        />

        <select
          className="time-filter"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Leave Type</th>
              <th>Applied Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredLeaves.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: "center", color: "#888", padding: "20px" }}>
                  No records found
                </td>
              </tr>
            ) : (
              filteredLeaves.map((leave) => (
                <tr key={leave.id}>
                  {/* 🎯 FIX: Re-mapped all fields to match your App.js state keys ('name', 'type', 'date') */}
                  <td className="emp-link">{leave.name}</td>
                  <td>{leave.type}</td>
                  <td>{leave.date}</td>
                  <td>
                    <span className={`badge ${(leave.status || "Pending").toLowerCase()}`}>
                      {leave.status || "Pending"}
                    </span>
                  </td>

                  <td>
                    <button
                      className="btn-details"
                      style={{ backgroundColor: "#4CAF50", marginRight: "5px" }}
                      onClick={() => updateStatus && updateStatus(leave.id, "Approved")}
                    >
                      Approve
                    </button>

                    <button
                      className="btn-details"
                      style={{ backgroundColor: "#F44336", marginRight: "5px" }}
                      onClick={() => updateStatus && updateStatus(leave.id, "Rejected")}
                    >
                      Reject
                    </button>
                    
                    <button 
                      className="btn-details"
                      style={{ backgroundColor: "#777" }}
                      onClick={() => deleteLeave && deleteLeave(leave.id)}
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
    </div>
  );
}

export default LeaveHistory;
