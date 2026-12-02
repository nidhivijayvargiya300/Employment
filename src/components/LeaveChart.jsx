import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

function LeaveChart({ leaves = [] }) {
  // Main Pie Chart Data Calculation (Left Side)
  const data = [
    { name: "Approved", value: leaves.filter((l) => l.status === "Approved").length },
    { name: "Rejected", value: leaves.filter((l) => l.status === "Rejected" || l.status === "Declined").length },
    { name: "Pending", value: leaves.filter((l) => l.status === "Pending").length },
  ];

  // Robust parsing script that extracts numbers safely
  const getTakenDays = (typeKeyword) => {
    return leaves
      .filter(l => (l.status === "Approved" || l.status === "Verified") && l.type && l.type.toLowerCase().includes(typeKeyword.toLowerCase()))
      .reduce((sum, current) => {
        const match = current.type.match(/\d+/); 
        const daysCount = match ? parseInt(match, 10) : 1; 
        return sum + daysCount;
      }, 0);
  };

  const quotaDetails = [
    { type: "Casual Leave", total: 12, taken: getTakenDays("Casual") },
    { type: "Medical Leave", total: 10, taken: getTakenDays("Medical") },
    { type: "Vacation Leave", total: 90, taken: getTakenDays("Vacation") },
     { type: "Menstrual Leave", total: 12, taken: getTakenDays("Menstrual;") }
  ];

  return (
    <div className="table-card">
      <h2 style={{ textAlign: "center", marginBottom: "25px", color: "#34c5c2", fontWeight: "700" }}>
        Leave Status Overview
      </h2>

      {/* Main Flex Layout Wrapper */}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "flex-start", alignItems: "flex-start", gap: "40px" }}>
        
        {/* ─── LEFT COLUMN: CHART + NEW ACTIVITY ACTIVITY LIST TO FILL GAP ─── */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "400px" }}>
          
          {/* Pie Chart Canvas */}
          <PieChart width={300} height={200}>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={60}
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={["#e27f94", "#8a79e5", "#61afc4"][index]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend verticalAlign="bottom" align="center" />
          </PieChart>

          {/* 🎯 NEW: Compact Recent Activity feed placed directly in the empty gap under chart legend */}
          <div style={{ width: "100%", marginTop: "25px", borderTop: "1px dashed #e2e8f0", paddingTop: "15px" }}>
            <span style={{textAlign:"center" , fontSize: "18px", color: "#537bb3", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px", display: "block", marginBottom: "8px" }}>
              ⚡ Recent Actions Log
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {leaves.slice(0, 4).map((leave) => (
                <div key={leave.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "12px", background: "#f8fafc", padding: "6px 10px", borderRadius: "4px" }}>
                  <span style={{ fontWeight: "500", color: "#334155" }}>{leave.name}</span>
                  <span className={`badge ${(leave.status || 'Pending').toLowerCase()}`} style={{ fontSize: "10px", padding: "2px 6px" }}>
                    {leave.status}
                  </span>
                </div>
              ))}
              {leaves.length === 0 && (
                <span style={{ fontSize: "12px", color: "#cbd5e1", textAlign: "center" }}>No logs recorded</span>
              )}
            </div>
          </div>

        </div>
     

        {/* ─── RIGHT COLUMN: Leave Balance Tracking Roster ─── */}
        <div style={{ flex: 1, minWidth: "280px", maxWidth: "600px" }}>
          <h4 style={{textAlign:"center", margin: "0 0 12px 0", color: "#c58ba6", borderBottom: "2px solid #acc5de", paddingBottom: "10px", fontWeight: "700", fontSize: "18px" }}>
            Current Annual Leave Tracking
          </h4>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {quotaDetails.map((quota, idx) => {
              const balance = Math.max(0, quota.total - quota.taken);
              return (
                <div 
                  key={idx} 
                  style={{ 
                    display: "flex", 
                    justifyContent: "space-between", 
                    alignItems: "center", 
                    padding: "12px 16px", 
                    background: "#f8fafc", 
                    borderRadius: "8px",
                    borderLeft: "4px solid #3f51b5",
                    borderTop: "1px solid #e2e8f0",
                    borderRight: "1px solid #e2e8f0",
                    borderBottom: "1px solid #e2e8f0",
                    boxShadow: "0 1px 2px rgba(0,0,0,0.01)"
                  }}
                >
                  <div>
                    <span style={{ fontWeight: "600", color: "#1e293b", display: "block", fontSize: "14px" }}>
                      {quota.type}
                    </span>
                    <span style={{ fontSize: "11px", color: "#64748b" }}>
                      Taken: {quota.taken} {quota.taken === 1 ? 'day' : 'days'}
                    </span>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <span style={{ fontSize: "18px", fontWeight: "700", color: "#3f51b5", display: "block", lineHeight: "1.2" }}>
                      {balance}
                    </span>
                    <span style={{ fontSize: "9px", color: "#94a3b8", textTransform: "uppercase", fontWeight: "600", letterSpacing: "0.5px" }}>
                      Available
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}

export default LeaveChart;
