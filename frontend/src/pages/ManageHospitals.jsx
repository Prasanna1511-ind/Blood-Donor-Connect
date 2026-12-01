import React, { useState } from "react";
import {
  Search,
  MapPin,
  Mail,
  Phone,
  CheckCircle,
  XCircle
} from "lucide-react";

import "../styles/ManageHospitals.css";

function ManageHospitals() {

  const [hospitals, setHospitals] = useState([
    {
      id: 1,
      name: "KMCH Hospital",
      email: "contact@kmch.com",
      phone: "+91 9876543210",
      city: "Coimbatore",
      status: "Approved"
    },
    {
      id: 2,
      name: "Government Hospital",
      email: "gh@gmail.com",
      phone: "+91 9876543211",
      city: "Tiruppur",
      status: "Pending"
    },
    {
      id: 3,
      name: "City Hospital",
      email: "city@gmail.com",
      phone: "+91 9876543212",
      city: "Erode",
      status: "Approved"
    }
  ]);

  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All");

  const filteredHospitals = hospitals.filter((hospital) => {

    const matchesName = hospital.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCity =
      city === "All" || hospital.city === city;

    return matchesName && matchesCity;
  });

  const updateStatus = (id, newStatus) => {
    setHospitals(
      hospitals.map((hospital) =>
        hospital.id === id
          ? { ...hospital, status: newStatus }
          : hospital
      )
    );
  };

  return (
    <div className="manage-hospitals">

      <div className="manage-hospitals-header">
        <h1>Manage Hospitals</h1>
        <p>View and manage registered hospitals.</p>
      </div>

      {/* Search and Filter */}
      <div className="hospital-filters">

        <div className="hospital-search">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search hospital name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
        >
          <option value="All">All Cities</option>
          <option value="Coimbatore">Coimbatore</option>
          <option value="Tiruppur">Tiruppur</option>
          <option value="Erode">Erode</option>
        </select>

      </div>

      {/* Hospital List */}
      <div className="hospital-list">

        {filteredHospitals.length > 0 ? (

          filteredHospitals.map((hospital) => (

            <div className="hospital-card" key={hospital.id}>

              <div className="hospital-info">

                <h3>{hospital.name}</h3>

                <p>
                  <Mail size={15} />
                  {hospital.email}
                </p>

                <p>
                  <Phone size={15} />
                  {hospital.phone}
                </p>

                <p>
                  <MapPin size={15} />
                  {hospital.city}
                </p>

              </div>

              <div className="hospital-actions">

                <span className={`hospital-status ${hospital.status.toLowerCase()}`}>
                  {hospital.status}
                </span>

                {hospital.status === "Pending" ? (
                  <button
                    className="approve-btn"
                    onClick={() => updateStatus(hospital.id, "Approved")}
                  >
                    <CheckCircle size={16} />
                    Approve
                  </button>
                ) : (
                  <button
                    className="deactivate-hospital-btn"
                    onClick={() => updateStatus(hospital.id, "Inactive")}
                  >
                    <XCircle size={16} />
                    Deactivate
                  </button>
                )}

              </div>

            </div>

          ))

        ) : (
          <p className="no-hospitals">No hospitals found.</p>
        )}

      </div>

    </div>
  );
}

export default ManageHospitals;