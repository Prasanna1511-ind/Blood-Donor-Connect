import React, { useState } from "react";
import { Droplet, MapPin, Calendar, Clock } from "lucide-react";
import "../styles/RequestHistory.css";

function RequestHistory() {

  const [requests] = useState([
    {
      id: 1,
      bloodGroup: "O+",
      units: 2,
      hospital: "City Hospital",
      city: "Coimbatore",
      date: "2026-11-25",
      status: "Pending"
    },
    {
      id: 2,
      bloodGroup: "A+",
      units: 1,
      hospital: "Government Hospital",
      city: "Tiruppur",
      date: "2026-11-20",
      status: "Accepted"
    },
    {
      id: 3,
      bloodGroup: "B+",
      units: 3,
      hospital: "Medical College Hospital",
      city: "Erode",
      date: "2026-11-15",
      status: "Completed"
    }
  ]);

  return (
    <div className="request-history-page">

      <div className="history-heading">
        <h1>Request History</h1>
        <p>View and track your previous blood requests.</p>
      </div>

      <div className="history-list">

        {requests.map((request) => (

          <div className="history-card" key={request.id}>

            <div className="history-card-top">

              <div className="history-blood">
                <Droplet size={22} />
                <h2>{request.bloodGroup}</h2>
              </div>

              <span className={`request-status ${request.status.toLowerCase()}`}>
                {request.status}
              </span>

            </div>

            <div className="history-details">

              <p>
                <strong>Required Units:</strong> {request.units}
              </p>

              <p>
                <strong>Hospital:</strong> {request.hospital}
              </p>

              <p>
                <MapPin size={16} />
                {request.city}
              </p>

              <p>
                <Calendar size={16} />
                {request.date}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default RequestHistory;