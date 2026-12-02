import React, { useState } from 'react';

function LeaveForm({ leaves, setLeaves, setCurrentScreen }) {
  const [employeeName, setEmployeeName] = useState('');
  const [leaveType, setLeaveType] = useState('Casual Leave');
  
  // 🎯 New: Separate state fields for multi-day support
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // 🎯 Logic: Calculate the dynamic day difference
    const start = new Date(startDate);
    const end = new Date(endDate);
    const timeDiff = end.getTime() - start.getTime();
    
    // Convert milliseconds to days and add 1 day to make inclusive (e.g., Oct 9 to Oct 10 = 2 days)
    const calculatedDays = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1;

    // Validation: Ensure end date is not before start date
    if (calculatedDays < 1) {
      alert("End Date cannot be earlier than Start Date!");
      return;
    }

    const newRequest = {
      id: Date.now(),
      empId: `ASTR00${Math.floor(1000 + Math.random() * 9000)}`,
      name: employeeName,
      type: `${leaveType} (${calculatedDays} ${calculatedDays === 1 ? 'Day' : 'Days'})`, // Shows duration inside history
      status: "Pending",
      date: `${startDate} to ${endDate}` // Stores the full duration format string cleanly
    };

    setLeaves([newRequest, ...leaves]);
    setCurrentScreen('dashboard');
  };

  return (
    <div className="table-card" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div className="table-header">
        <h3>Apply For New Leave</h3>
      </div>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '10px' }}>
        
        {/* Employee Name */}
        <div>
          <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: '#64748b', fontWeight: '600' }}>
            EMPLOYEE FULL NAME
          </label>
          <input
            type="text"
            className="time-filter"
            style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }}
            placeholder="Enter your full name..."
            value={employeeName}
            onChange={(e) => setEmployeeName(e.target.value)}
            required
          />
        </div>

        {/* Leave Type */}
        <div>
          <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: '#64748b', fontWeight: '600' }}>
            LEAVE TYPE
          </label>
          <select 
            className="time-filter" 
            style={{ width: '100%', padding: '10px', height: '40px' }}
            value={leaveType}
            onChange={(e) => setLeaveType(e.target.value)}
          >
            <option value="Casual Leave">Casual Leave</option>
            <option value="Medical Leave">Medical Leave</option>
            <option value="Vacation Leave">Vacation Leave</option>
            <option value="Menstrual Leave">Menstrual Leave</option>
          </select>
        </div>

        {/* Date Inputs Grid Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: '#64748b', fontWeight: '600' }}>
              START DATE
            </label>
            <input
              type="date"
              className="time-filter"
              style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }}
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: '#64748b', fontWeight: '600' }}>
              END DATE
            </label>
            <input
              type="date"
              className="time-filter"
              style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }}
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Action Button */}
        <button 
          type="submit" 
          className="btn-details" 
          style={{ 
            padding: '12px', 
            fontSize: '14px', 
            fontWeight: '600', 
            backgroundColor: '#3f51b5',
            marginTop: '10px'
          }}
        >
          Submit Leave Request
        </button>

      </form>
    </div>
  );
}

export default LeaveForm;
