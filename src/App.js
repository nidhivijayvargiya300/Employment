import { useState, useEffect } from "react";
import './App.css'; 
import LeaveForm from "./components/LeaveForm";
import LeaveHistory from "./components/LeaveHistory";
import LeaveChart from "./components/LeaveChart";
import DepartmentSection from "./components/DepartmentSection";




function App() {
  const [currentScreen, setCurrentScreen] = useState('dashboard');

  // 🎯 Initial Mock Data Seed (Only used the very first time the app loads)
  const initialMockData = [
    { id: 1, empId: "ASTR012447", name: "Will Williams", type: "Casual Leave (1 Day)", status: "Approved", date: "2026-10-09 to 2026-10-09" },
    { id: 2, empId: "ASTR000084", name: "Jennifer Foltz", type: "Medical Leave (1 Day)", status: "Pending", date: "2026-10-08 to 2026-10-08" },
    { id: 3, empId: "ASTR002996", name: "Carol Reed", type: "Maternity Leave (1 Day)", status: "Rejected", date: "2026-10-05 to 2026-10-05" }
  ];

  // 🎯 Lazy state initialization: Reads from localStorage right when the page hits the browser
  const [leaves, setLeaves] = useState(() => {
    const savedLeaves = localStorage.getItem("employee_leaves");
    return savedLeaves ? JSON.parse(savedLeaves) : initialMockData;
  });

  // 🎯 Synchronize data array mutations out to LocalStorage seamlessly whenever "leaves" updates
  useEffect(() => {
    localStorage.setItem("employee_leaves", JSON.stringify(leaves));
  }, [leaves]);

  // Action Handler 1: Update request status dynamically
  const updateStatus = (id, newStatus) => {
    setLeaves(prevLeaves =>
      prevLeaves.map(leave =>
        leave.id === id ? { ...leave, status: newStatus } : leave
      )
    );
  };

  // Action Handler 2: Delete a record row cleanly
  const deleteLeave = (id) => {
    setLeaves(prevLeaves => prevLeaves.filter(leave => leave.id !== id));
  };

  // Derived calculation metrics (automatically recalculates on array mutation)
  const totalRequests = leaves.length;
  const approvedCount = leaves.filter(l => l.status === "Approved").length;
  const rejectedCount = leaves.filter(l => l.status === "Rejected").length;
  const pendingCount = leaves.filter(l => l.status === "Pending").length;

  const renderMainContent = () => {
    switch (currentScreen) {
      case 'dashboard':
        return (
          <>
        
        
            {/* Stat Cards Row */}
            <section className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon" style={{ backgroundColor: "#3f51b5" }}>💼</div>
                <div className="stat-details">
                  <span className="stat-label">Total Requests</span>
                  <span className="stat-count">{totalRequests}</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon" style={{ backgroundColor: "#4CAF50" }}>✅</div>
                <div className="stat-details">
                  <span className="stat-label">Approved</span>
                  <span className="stat-count">{approvedCount}</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon" style={{ backgroundColor: "#F44336" }}>❌</div>
                <div className="stat-details">
                  <span className="stat-label">Rejected</span>
                  <span className="stat-count">{rejectedCount}</span>
                </div>
              </div>
            </section>

            {/* Pie Chart Card */}
            <section className="table-card">
              <LeaveChart leaves={leaves} />
            </section>
          </>
        );
      case 'apply':
        return <LeaveForm leaves={leaves} setLeaves={setLeaves} setCurrentScreen={setCurrentScreen} />;
      
      case 'department-section':
  return <DepartmentSection />;
        case 'history':
      case 'pending':
      case 'approved':
      case 'rejected':
        return (
          <LeaveHistory 
            leaves={leaves} 
            updateStatus={updateStatus} 
            deleteLeave={deleteLeave} 
          />
        );
      default:
        return <h2>Screen Not Found</h2>;
    }
  };

  return (
    <div className="admin-layout">
      
      {/* LEFT SIDEBAR NAVIGATION */}
      <aside className="sidebar-nav">
        <div className="sidebar-brand">EMPLOYEE LEAVE MANAGEMENT</div>
        <nav className="menu-list">
          <div 
            className={`menu-item ${currentScreen === 'dashboard' ? 'active' : ''}`}
            onClick={() => setCurrentScreen('dashboard')}
          >
            📊 Dashboard
          </div>
          <div 
            className={`menu-item ${currentScreen === 'apply' ? 'active' : ''}`}
            onClick={() => setCurrentScreen('apply')}
          >
            📝 Apply Leave
          </div>
          <div 
            className={`menu-item ${['history', 'pending', 'approved', 'rejected'].includes(currentScreen) ? 'active' : ''}`}
            onClick={() => setCurrentScreen('history')}
          >
            {/* Update your old Department Section menu row to look exactly like this */}


            📂 Leave History
          </div>
          <div 
  className={`menu-item ${currentScreen === 'department-section' ? 'active' : ''}`}
  onClick={() => setCurrentScreen('department-section')}
>
  🏢 Department Section
</div>
          
          <div className="menu-group">
            <span className="group-title">📅 Manage Leave</span>
            <div 
              className={`sub-item ${currentScreen === 'pending' ? 'active' : ''}`}
              onClick={() => setCurrentScreen('pending')}
            >
              ⏳ Pending ({pendingCount})
            </div>
            <div 
              className={`sub-item ${currentScreen === 'approved' ? 'active' : ''}`}
              onClick={() => setCurrentScreen('approved')}
            >
              ✅ Approved ({approvedCount})
            </div>
            <div 
              className={`sub-item ${currentScreen === 'rejected' ? 'active' : ''}`}
              onClick={() => setCurrentScreen('rejected')}
            >
              ❌ Declined ({rejectedCount})
            </div>
          </div>
        </nav>
      </aside>

      {/* RIGHT WORKSPACE */}
      <div className="main-panel">
        <header className="top-header">
          <div className="breadcrumbs">
            <h1 style={{ margin: 0 }}>
              {currentScreen === 'dashboard' ? 'Dashboard' : currentScreen.replace('-', ' ')}
            </h1>
            {/* 🎯 FIX: Formatted string text output replacing the greeting placeholder */}
            <span>
              {currentScreen === 'dashboard' ? "Home / Admin's Dashboard" : `Home / ${currentScreen.replace('-', ' ')}`}
            </span>
          </div>
          <div className="admin-profile">👤 ADMIN</div>
        </header>

        <main className="dashboard-content">
          {renderMainContent()}
        </main>
      </div>
    </div>
  );
}

export default App;
