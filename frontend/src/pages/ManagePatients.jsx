import React, { useState } from "react";
import { Search, MapPin, Droplet, UserCheck, UserX } from "lucide-react";
import "../styles/ManagePatients.css";

function ManagePatients() {

  const [patients, setPatients] = useState([
    {
      id: 1,
      name: "Arun Kumar",
      email: "arun@gmail.com",
      bloodGroup: "O+",
      city: "Coimbatore",
      status: "Active"
    },
    {
      id: 2,
      name: "Rahul",
      email: "rahul@gmail.com",
      bloodGroup: "A+",
      city: "Tiruppur",
      status: "Active"
    },
    {
      id: 3,
      name: "Karthik",
      email: "karthik@gmail.com",
      bloodGroup: "B+",
      city: "Erode",
      status: "Inactive"
    }
  ]);

  const [search, setSearch] = useState("");
  const [bloodGroup, setBloodGroup] = useState("All");

  const filteredPatients = patients.filter((patient) => {

    const matchesName = patient.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesBloodGroup =
      bloodGroup === "All" || patient.bloodGroup === bloodGroup;

    return matchesName && matchesBloodGroup;
  });

  const toggleStatus = (id) => {
    setPatients(
      patients.map((patient) =>
        patient.id === id
          ? {
              ...patient,
              status: patient.status === "Active" ? "Inactive" : "Active"
            }
          : patient
      )
    );
  };

  return (
    <div className="manage-patients">

      <div className="manage-patients-header">
        <h1>Manage Patients</h1>
        <p>View and manage registered patients.</p>
      </div>

      {/* Search and Filter */}
      <div className="patient-filters">

        <div className="patient-search">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search patient name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={bloodGroup}
          onChange={(e) => setBloodGroup(e.target.value)}
        >
          <option value="All">All Blood Groups</option>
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

      {/* Patient List */}
      <div className="patient-list">

        {filteredPatients.length > 0 ? (

          filteredPatients.map((patient) => (

            <div className="patient-card" key={patient.id}>

              <div className="patient-info">

                <h3>{patient.name}</h3>
                <p>{patient.email}</p>

                <div className="patient-meta">
                  <span>
                    <Droplet size={15} />
                    {patient.bloodGroup}
                  </span>

                  <span>
                    <MapPin size={15} />
                    {patient.city}
                  </span>
                </div>

              </div>

              <div className="patient-actions">

                <span className={`patient-status ${patient.status.toLowerCase()}`}>
                  {patient.status}
                </span>

                <button
                  className={
                    patient.status === "Active"
                      ? "patient-deactivate-btn"
                      : "patient-activate-btn"
                  }
                  onClick={() => toggleStatus(patient.id)}
                >
                  {patient.status === "Active" ? (
                    <><UserX size={16} /> Deactivate</>
                  ) : (
                    <><UserCheck size={16} /> Activate</>
                  )}
                </button>

              </div>

            </div>

          ))

        ) : (
          <p className="no-patients">No patients found.</p>
        )}

      </div>

    </div>
  );
}

export default ManagePatients;