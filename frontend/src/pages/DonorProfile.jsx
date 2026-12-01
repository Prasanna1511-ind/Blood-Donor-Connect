import React from "react";
import { User, Mail, Phone, MapPin, Droplet, Calendar, Edit } from "lucide-react";
import "../styles/DonorProfile.css";

function DonorProfile() {
  return (
    <div className="donor-profile-page">

      <div className="profile-heading">
        <h1>My Profile</h1>
        <p>View and manage your donor information.</p>
      </div>

      <div className="profile-card">

        <div className="profile-top">
          <div className="profile-avatar">
            <User size={45} />
          </div>

          <div>
            <h2>Donor Name</h2>
            <p>Blood Donor</p>
          </div>

          <button className="edit-profile-btn">
            <Edit size={16} /> Edit Profile
          </button>
        </div>

        <div className="profile-details">

          <div className="profile-field">
            <Mail />
            <div>
              <span>Email Address</span>
              <p>donor@example.com</p>
            </div>
          </div>

          <div className="profile-field">
            <Phone />
            <div>
              <span>Phone Number</span>
              <p>+91 9876543210</p>
            </div>
          </div>

          <div className="profile-field">
            <Droplet />
            <div>
              <span>Blood Group</span>
              <p>O Positive (O+)</p>
            </div>
          </div>

          <div className="profile-field">
            <MapPin />
            <div>
              <span>City</span>
              <p>Coimbatore, Tamil Nadu</p>
            </div>
          </div>

          <div className="profile-field">
            <Calendar />
            <div>
              <span>Last Donation Date</span>
              <p>Not Updated</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default DonorProfile;