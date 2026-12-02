import React, { useState } from 'react';

function DepartmentSection() {
  // Initial Mock Department Database Pool
  const [departments, setDepartments] = useState([
    { id: 1, name: "Engineering Branch", head: "Will Williams", staffCount: 14 },
    { id: 2, name: "Human Resources", head: "Jennifer Foltz", staffCount: 4 },
    { id: 3, name: "UI/UX Creative Design", head: "Shawn Den", staffCount: 6 },
    { id: 4, name: "Operations & QA", head: "Carol Reed", staffCount: 9 }
  ]);

  const [newDeptName, setNewDeptName] = useState('');
  const [newDeptHead, setNewDeptHead] = useState('');

  const handleAddDepartment = (e) => {
    e.preventDefault();
    if (!newDeptName.trim()) return;

    const freshDept = {
      id: Date.now(),
      name: newDeptName,
      head: newDeptHead.trim() ? newDeptHead : "Unassigned Manager",
      staffCount: 0 // Starts empty until employees are assigned
    };

    setDepartments([...departments, freshDept]);
    setNewDeptName('');
    setNewDeptHead('');
  };

  return (
    <div className="table-card">
      <div className="table-header">
        <h3>Corporate Department Registry</h3>
      </div>

      {/* ＋ Add New Branch Form Block */}
      <form 
        onSubmit={handleAddDepartment} 
        style={{ 
          display: "flex", 
          flexWrap: "wrap", 
          gap: "12px", 
          marginBottom: "25px", 
          background: "#f8fafc", 
          padding: "16px", 
          borderRadius: "8px",
          border: "1px solid #e2e8f0"
        }}
      >
        <input 
          type="text" 
          className="time-filter"
          placeholder="Department Name (e.g. Marketing)..."
          value={newDeptName}
          onChange={(e) => setNewDeptName(e.target.value)}
          style={{ flex: 1, minWidth: "200px", padding: "10px" }}
          required
        />
        <input 
          type="text" 
          className="time-filter"
          placeholder="Department Head Name..."
          value={newDeptHead}
          onChange={(e) => setNewDeptHead(e.target.value)}
          style={{ flex: 1, minWidth: "200px", padding: "10px" }}
        />
        <button 
          type="submit" 
          className="btn-details" 
          style={{ backgroundColor: "#3f51b5", padding: "10px 20px", fontWeight: "600" }}
        >
          ＋ Add Department
        </button>
      </form>

      {/* Data Table View */}
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>S.N</th>
              <th>DEPARTMENT NAME</th>
              <th>DEPARTMENT HEAD</th>
              <th>ACTIVE WORKFORCE</th>
            </tr>
          </thead>
          <tbody>
            {departments.map((dept, idx) => (
              <tr key={dept.id}>
                <td>{idx + 1}</td>
                <td style={{ fontWeight: "600", color: "#1e293b" }}>{dept.name}</td>
                <td className="emp-link">{dept.head}</td>
                <td>
                  <span className="badge approved" style={{ backgroundColor: "#e0e7ff", color: "#4338ca" }}>
                    {dept.staffCount} Active Members
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DepartmentSection;
