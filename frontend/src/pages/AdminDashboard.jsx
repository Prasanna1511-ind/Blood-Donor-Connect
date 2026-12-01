import React from "react";
import {
  Users,
  Heart,
  Building2,
  ClipboardList,
  Activity
} from "lucide-react";

import "../styles/AdminDashboard.css";

function AdminDashboard() {

  const activities = [
    {
      id: 1,
      title: "New Donor Registered",
      description: "Arun Kumar joined as a donor.",
      time: "10 minutes ago"
    },
    {
      id: 2,
      title: "New Blood Request",
      description: "A+ blood request received.",
      time: "30 minutes ago"
    },
    {
      id: 3,
      title: "Hospital Registered",
      description: "KMCH Hospital registered.",
      time: "1 hour ago"
    }
  ];

  return (
    <div className="admin-dashboard">

      {/* Header */}
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <p>Monitor and manage Blood Donor Connect.</p>
      </div>

      {/* Statistics */}
      <div className="admin-stats">

        <div className="admin-stat-card">
          <Users />
          <h3>Total Donors</h3>
          <h2>250</h2>
        </div>

        <div className="admin-stat-card">
          <Heart />
          <h3>Total Patients</h3>
          <h2>180</h2>
        </div>

        <div className="admin-stat-card">
          <Building2 />
          <h3>Hospitals</h3>
          <h2>25</h2>
        </div>

        <div className="admin-stat-card">
          <ClipboardList />
          <h3>Blood Requests</h3>
          <h2>120</h2>
        </div>

      </div>

      {/* Recent Activities */}
      <div className="admin-activities">

        <h2>Recent Activities</h2>

        {activities.map((activity) => (

          <div className="admin-activity-card" key={activity.id}>

            <div className="activity-icon">
              <Activity />
            </div>

            <div className="activity-info">
              <h3>{activity.title}</h3>
              <p>{activity.description}</p>
              <span>{activity.time}</span>
            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default AdminDashboard;