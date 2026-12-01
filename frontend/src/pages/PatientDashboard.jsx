import React from "react";
import {
  Droplet,
  Search,
  FilePlus,
  Clock,
  CheckCircle,
  Activity,
  MapPin
} from "lucide-react";

import { Link } from "react-router-dom";
import "../styles/PatientDashboard.css";

function PatientDashboard() {

  const requests = [
    {
      id: 1,
      bloodGroup: "O+",
      units: 2,
      hospital: "City Hospital",
      city: "Coimbatore",
      status: "Pending"
    },
    {
      id: 2,
      bloodGroup: "A+",
      units: 1,
      hospital: "Government Hospital",
      city: "Tiruppur",
      status: "Completed"
    }
  ];

  return (
    <div className="patient-dashboard">

      {/* Welcome Section */}
      <div className="patient-welcome">
        <div>
          <h1>Welcome, Patient! 👋</h1>
          <p>Manage your blood requests and find potential donors.</p>
        </div>

        <Droplet size={55} />
      </div>

      {/* Statistics */}
      <div className="patient-stats">

        <div className="patient-stat-card">
          <FilePlus />
          <h3>2</h3>
          <p>Total Requests</p>
        </div>

        <div className="patient-stat-card">
          <Clock />
          <h3>1</h3>
          <p>Pending Requests</p>
        </div>

        <div className="patient-stat-card">
          <CheckCircle />
          <h3>1</h3>
          <p>Completed Requests</p>
        </div>

        <div className="patient-stat-card">
          <Activity />
          <h3>0</h3>
          <p>Active Donor Responses</p>
        </div>

      </div>

      {/* Quick Actions */}
      <div className="patient-section">

        <h2>Quick Actions</h2>

        <div className="patient-actions">

          <Link to="/blood-requests" className="patient-action-card">
            <FilePlus />
            <h3>Create Blood Request</h3>
            <p>Submit a new blood requirement.</p>
          </Link>

          <Link to="/search-donors" className="patient-action-card">
            <Search />
            <h3>Search Donors</h3>
            <p>Find potential blood donors.</p>
          </Link>

          <Link to="/request-history" className="patient-action-card">
            <Clock />
            <h3>Request History</h3>
            <p>View your previous requests.</p>
          </Link>

        </div>

      </div>

      {/* Recent Requests */}
      <div className="patient-section">

        <h2>Recent Blood Requests</h2>

        <div className="patient-request-list">

          {requests.map((request) => (

            <div className="patient-request-card" key={request.id}>

              <div>
                <h3>
                  <Droplet size={18} />
                  {request.bloodGroup} Blood
                </h3>

                <p>{request.units} Units Required</p>

                <p>
                  <MapPin size={15} />
                  {request.hospital}, {request.city}
                </p>
              </div>

              <span className={`patient-request-status ${request.status.toLowerCase()}`}>
                {request.status}
              </span>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default PatientDashboard;