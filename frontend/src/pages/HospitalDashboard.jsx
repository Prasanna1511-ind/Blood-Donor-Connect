import React from "react";
import {
  LayoutDashboard,
  ClipboardList,
  Clock,
  CheckCircle,
  Droplet,
  MapPin
} from "lucide-react";

import "../styles/HospitalDashboard.css";

function HospitalDashboard() {

  const recentRequests = [
    {
      id: 1,
      patient: "Arun Kumar",
      bloodGroup: "O+",
      units: 2,
      city: "Coimbatore",
      status: "Pending"
    },
    {
      id: 2,
      patient: "Rahul",
      bloodGroup: "A+",
      units: 1,
      city: "Tiruppur",
      status: "Accepted"
    },
    {
      id: 3,
      patient: "Karthik",
      bloodGroup: "B+",
      units: 1,
      city: "Coimbatore",
      status: "Completed"
    }
  ];

  return (
    <div className="hospital-dashboard">

      {/* Header */}
      <div className="hospital-header">
        <div>
          <h1>Hospital Dashboard</h1>
          <p>Welcome back! Manage your blood requests.</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="hospital-stats">

        <div className="hospital-stat-card">
          <ClipboardList />
          <h3>Total Requests</h3>
          <h2>25</h2>
        </div>

        <div className="hospital-stat-card">
          <Clock />
          <h3>Pending Requests</h3>
          <h2>8</h2>
        </div>

        <div className="hospital-stat-card">
          <CheckCircle />
          <h3>Completed</h3>
          <h2>17</h2>
        </div>

        <div className="hospital-stat-card">
          <Droplet />
          <h3>Blood Groups</h3>
          <h2>8</h2>
        </div>

      </div>

      {/* Recent Requests */}
      <div className="hospital-requests">

        <h2>Recent Blood Requests</h2>

        <div className="hospital-request-list">

          {recentRequests.map((request) => (

            <div className="hospital-request-card" key={request.id}>

              <div>
                <h3>{request.patient}</h3>
                <p>
                  <Droplet size={15} />
                  {request.bloodGroup} - {request.units} Unit(s)
                </p>
                <p>
                  <MapPin size={15} />
                  {request.city}
                </p>
              </div>

              <span className={`hospital-status ${request.status.toLowerCase()}`}>
                {request.status}
              </span>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default HospitalDashboard;