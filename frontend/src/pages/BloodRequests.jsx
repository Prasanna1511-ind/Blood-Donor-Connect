import React, { useState } from "react";
import {
  Droplet,
  MapPin,
  Calendar,
  Hospital,
  Send
} from "lucide-react";

import "../styles/BloodRequests.css";

function BloodRequests() {

  const [formData, setFormData] = useState({
    patientName: "",
    bloodGroup: "",
    units: "",
    hospital: "",
    city: "",
    requiredDate: "",
    urgency: "",
    message: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Blood Request Details:", formData);

    alert("Blood request submitted successfully!");
  };

  return (
    <div className="blood-request-page">

      <div className="request-heading">
        <h1>Blood Request</h1>
        <p>Submit your blood requirement details.</p>
      </div>

      <form className="request-form" onSubmit={handleSubmit}>

        <h2>
          <Droplet /> Request Information
        </h2>

        <div className="form-grid">

          <div className="form-group">
            <label>Patient Name</label>
            <input
              type="text"
              name="patientName"
              placeholder="Enter patient name"
              value={formData.patientName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Blood Group</label>
            <select
              name="bloodGroup"
              value={formData.bloodGroup}
              onChange={handleChange}
              required
            >
              <option value="">Select Blood Group</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
            </select>
          </div>

          <div className="form-group">
            <label>Required Units</label>
            <input
              type="number"
              name="units"
              placeholder="Enter units"
              min="1"
              max="10"
              value={formData.units}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Hospital Name</label>
            <input
              type="text"
              name="hospital"
              placeholder="Enter hospital name"
              value={formData.hospital}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>City / Location</label>
            <input
              type="text"
              name="city"
              placeholder="Enter city"
              value={formData.city}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Required Date</label>
            <input
              type="date"
              name="requiredDate"
              value={formData.requiredDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Urgency Level</label>
            <select
              name="urgency"
              value={formData.urgency}
              onChange={handleChange}
              required
            >
              <option value="">Select Urgency</option>
              <option value="Normal">Normal</option>
              <option value="Urgent">Urgent</option>
              <option value="Emergency">Emergency</option>
            </select>
          </div>

          <div className="form-group full-width">
            <label>Additional Message</label>
            <textarea
              name="message"
              placeholder="Enter additional information..."
              rows="4"
              value={formData.message}
              onChange={handleChange}
            />
          </div>

        </div>

        <button type="submit" className="submit-request-btn">
          <Send size={18} />
          Submit Blood Request
        </button>

      </form>

    </div>
  );
}

export default BloodRequests;