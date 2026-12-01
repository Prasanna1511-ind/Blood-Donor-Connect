import React from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Droplet,
  Edit
} from "lucide-react";

import "../styles/PatientProfile.css";

function PatientProfile() {
  const patient = {
    name: "Arun Kumar",
    email: "arun@gmail.com",
    phone: "+91 9876543210",
    city: "Coimbatore",
    bloodGroup: "O+"
  };

  return (
    <div className="patient-profile">

      <div className="patient-profile-header">
        <h1>My Profile</h1>
        <p>View your personal information</p>
      </div>

      <div className="patient-profile-card">

        <div className="patient-profile-top">
          <div className="patient-avatar">
            <User size={45} />
          </div>

          <div>
            <h2>{patient.name}</h2>
            <p>Patient Account</p>
          </div>

          <button className="edit-profile-btn">
            <Edit size={17} />
            Edit Profile
          </button>
        </div>

        <div className="patient-profile-details">

          <div className="patient-detail">
            <Mail />
            <div>
              <span>Email Address</span>
              <h3>{patient.email}</h3>
            </div>
          </div>

          <div className="patient-detail">
            <Phone />
            <div>
              <span>Phone Number</span>
              <h3>{patient.phone}</h3>
            </div>
          </div>

          <div className="patient-detail">
            <MapPin />
            <div>
              <span>City</span>
              <h3>{patient.city}</h3>
            </div>
          </div>

          <div className="patient-detail">
            <Droplet />
            <div>
              <span>Blood Group</span>
              <h3>{patient.bloodGroup}</h3>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default PatientProfile;