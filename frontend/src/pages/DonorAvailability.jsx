import React, { useState } from "react";
import { CheckCircle, XCircle, Clock, Heart } from "lucide-react";
import "../styles/DonorAvailability.css";

function DonorAvailability() {
  const [availability, setAvailability] = useState("available");

  return (
    <div className="availability-page">

      <div className="availability-heading">
        <h1>Donor Availability</h1>
        <p>Manage your blood donation availability.</p>
      </div>

      <div className="availability-card">

        <div className="availability-icon">
          <Heart size={40} />
        </div>

        <h2>Your Availability Status</h2>

        <p className="availability-description">
          Let patients know whether you are currently willing
          to receive blood donation requests.
        </p>

        <div className={`availability-status ${availability}`}>
          {availability === "available" ? (
            <>
              <CheckCircle size={20} />
              Available
            </>
          ) : (
            <>
              <XCircle size={20} />
              Unavailable
            </>
          )}
        </div>

        <div className="availability-actions">

          <button
            className="available-btn"
            onClick={() => setAvailability("available")}
          >
            Available
          </button>

          <button
            className="unavailable-btn"
            onClick={() => setAvailability("unavailable")}
          >
            Unavailable
          </button>

        </div>

        <div className="availability-note">
          <Clock size={18} />
          <p>
            Your selection is currently temporary.
            It will be saved to the database in a later phase.
          </p>
        </div>

      </div>

    </div>
  );
}

export default DonorAvailability;