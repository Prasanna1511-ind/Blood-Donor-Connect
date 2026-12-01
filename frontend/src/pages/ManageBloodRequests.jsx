import React, { useState } from "react";
import {
  Droplet,
  MapPin,
  Calendar,
  CheckCircle,
  Clock
} from "lucide-react";

import "../styles/ManageBloodRequests.css";

function ManageBloodRequests() {

  const [requests, setRequests] = useState([
    {
      id: 1,
      patient: "Arun Kumar",
      bloodGroup: "O+",
      units: 2,
      city: "Coimbatore",
      date: "30-11-2026",
      status: "Pending"
    },
    {
      id: 2,
      patient: "Rahul",
      bloodGroup: "A+",
      units: 1,
      city: "Tiruppur",
      date: "29-11-2026",
      status: "Accepted"
    },
    {
      id: 3,
      patient: "Karthik",
      bloodGroup: "B+",
      units: 1,
      city: "Coimbatore",
      date: "28-11-2026",
      status: "Completed"
    }
  ]);

  const updateStatus = (id, newStatus) => {
    setRequests(
      requests.map((request) =>
        request.id === id
          ? { ...request, status: newStatus }
          : request
      )
    );
  };

  return (
    <div className="manage-requests">

      <div className="manage-requests-header">
        <h1>Manage Blood Requests</h1>
        <p>View and update patient blood requests.</p>
      </div>

      <div className="manage-request-list">

        {requests.map((request) => (

          <div className="manage-request-card" key={request.id}>

            <div className="manage-request-top">

              <div>
                <h2>{request.patient}</h2>
                <p>Request ID: #{request.id}</p>
              </div>

              <span className={`manage-status ${request.status.toLowerCase()}`}>
                {request.status}
              </span>

            </div>

            <div className="manage-request-details">

              <p>
                <Droplet size={17} />
                {request.bloodGroup} - {request.units} Unit(s)
              </p>

              <p>
                <MapPin size={17} />
                {request.city}
              </p>

              <p>
                <Calendar size={17} />
                {request.date}
              </p>

            </div>

            <div className="manage-request-actions">

              {request.status === "Pending" && (
                <>
                  <button
                    className="accept-btn"
                    onClick={() => updateStatus(request.id, "Accepted")}
                  >
                    Accept
                  </button>

                  <button
                    className="reject-btn"
                    onClick={() => updateStatus(request.id, "Rejected")}
                  >
                    Reject
                  </button>
                </>
              )}

              {request.status === "Accepted" && (
                <button
                  className="complete-btn"
                  onClick={() => updateStatus(request.id, "Completed")}
                >
                  Mark Completed
                </button>
              )}

              {request.status === "Completed" && (
                <p className="completed-message">
                  <CheckCircle size={17} />
                  Request Completed
                </p>
              )}

              {request.status === "Rejected" && (
                <p className="rejected-message">
                  <Clock size={17} />
                  Request Rejected
                </p>
              )}

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default ManageBloodRequests;