import React from "react";
import {
  Building2,
  Mail,
  Phone,
  MapPin,
  FileText,
  Edit
} from "lucide-react";

import "../styles/HospitalProfile.css";

function HospitalProfile() {

  const hospital = {
    name: "KMCH Hospital",
    email: "contact@kmch.com",
    phone: "+91 9876543210",
    address: "Avinashi Road",
    city: "Coimbatore",
    registration: "HOSP2026001"
  };

  return (
    <div className="hospital-profile">

      <div className="hospital-profile-header">
        <h1>Hospital Profile</h1>
        <p>View your hospital information</p>
      </div>

      <div className="hospital-profile-card">

        <div className="hospital-profile-top">

          <div className="hospital-avatar">
            <Building2 size={45} />
          </div>

          <div>
            <h2>{hospital.name}</h2>
            <p>Registered Hospital</p>
          </div>

          <button className="hospital-edit-btn">
            <Edit size={17} />
            Edit Profile
          </button>

        </div>

        <div className="hospital-profile-details">

          <div className="hospital-detail">
            <Mail />
            <div>
              <span>Email Address</span>
              <h3>{hospital.email}</h3>
            </div>
          </div>

          <div className="hospital-detail">
            <Phone />
            <div>
              <span>Phone Number</span>
              <h3>{hospital.phone}</h3>
            </div>
          </div>

          <div className="hospital-detail">
            <MapPin />
            <div>
              <span>Address</span>
              <h3>{hospital.address}</h3>
            </div>
          </div>

          <div className="hospital-detail">
            <MapPin />
            <div>
              <span>City</span>
              <h3>{hospital.city}</h3>
            </div>
          </div>

          <div className="hospital-detail">
            <FileText />
            <div>
              <span>Registration Number</span>
              <h3>{hospital.registration}</h3>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default HospitalProfile;