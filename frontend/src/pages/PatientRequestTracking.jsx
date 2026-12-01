import React from "react";
import { Clock, CheckCircle, XCircle, MapPin } from "lucide-react";
import "../styles/PatientRequestTracking.css";

function PatientRequestTracking() {

  const requests = [
    {
      id: 1,
      bloodGroup: "O+",
      units: 2,
      hospital: "KMCH Hospital",
      city: "Coimbatore",
      date: "30-11-2026",
      status: "Pending"
    },
    {
      id: 2,
      bloodGroup: "A+",
      units: 1,
      hospital: "Government Hospital",
      city: "Tiruppur",
      date: "28-11-2026",
      status: "Accepted"
    },
    {
      id: 3,
      bloodGroup: "B+",
      units: 1,
      hospital: "City Hospital",
      city: "Coimbatore",
      date: "25-11-2026",
      status: "Completed"
    }
  ];

  return (
    <div className="tracking-page">

      <div className="tracking-header">
        <h1>Track Blood Requests</h1>
        <p>Check the current status of your blood requests.</p>
      </div>

      <div className="tracking-list">

        {requests.map((request) => (

          <div className="tracking-card" key={request.id}>

            <div className="tracking-card-header">
              <h2>{request.bloodGroup} Blood</h2>

              <span className={`tracking-status ${request.status.toLowerCase()}`}>
                {request.status}
              </span>
            </div>

            <div className="tracking-details">
              <p><strong>Request ID:</strong> #{request.id}</p>
              <p><strong>Units:</strong> {request.units}</p>
              <p><strong>Hospital:</strong> {request.hospital}</p>
              <p><MapPin size={16} /> {request.city}</p>
              <p><strong>Request Date:</strong> {request.date}</p>
            </div>

            <div className="tracking-progress">

              {request.status === "Pending" && (
                <>
                  <Clock />
                  <span>Waiting for donor response</span>
                </>
              )}

              {request.status === "Accepted" && (
                <>
                  <CheckCircle />
                  <span>A donor has accepted your request</span>
                </>
              )}

              {request.status === "Completed" && (
                <>
                  <CheckCircle />
                  <span>Request successfully completed</span>
                </>
              )}

              {request.status === "Rejected" && (
                <>
                  <XCircle />
                  <span>Request was rejected</span>
                </>
              )}

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default PatientRequestTracking;