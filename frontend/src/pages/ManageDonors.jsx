import React, { useState } from "react";
import { Search, MapPin, Droplet, UserCheck, UserX } from "lucide-react";
import "../styles/ManageDonors.css";

function ManageDonors() {

  const [donors, setDonors] = useState([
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

  const filteredDonors = donors.filter((donor) => {
    const matchesName = donor.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesBloodGroup =
      bloodGroup === "All" || donor.bloodGroup === bloodGroup;

    return matchesName && matchesBloodGroup;
  });

  const toggleStatus = (id) => {
    setDonors(
      donors.map((donor) =>
        donor.id === id
          ? {
              ...donor,
              status: donor.status === "Active" ? "Inactive" : "Active"
            }
          : donor
      )
    );
  };

  return (
    <div className="manage-donors">

      <div className="manage-donors-header">
        <h1>Manage Donors</h1>
        <p>View and manage registered blood donors.</p>
      </div>

      {/* Search and Filter */}
      <div className="donor-filters">

        <div className="donor-search">
          <Search size={19} />
          <input
            type="text"
            placeholder="Search donor name..."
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

      {/* Donor List */}
      <div className="donor-list">

        {filteredDonors.length > 0 ? (

          filteredDonors.map((donor) => (

            <div className="donor-card" key={donor.id}>

              <div className="donor-info">
                <h3>{donor.name}</h3>
                <p>{donor.email}</p>

                <div className="donor-meta">
                  <span><Droplet size={15} /> {donor.bloodGroup}</span>
                  <span><MapPin size={15} /> {donor.city}</span>
                </div>
              </div>

              <div className="donor-actions">

                <span className={`donor-status ${donor.status.toLowerCase()}`}>
                  {donor.status}
                </span>

                <button
                  className={donor.status === "Active" ? "deactivate-btn" : "activate-btn"}
                  onClick={() => toggleStatus(donor.id)}
                >
                  {donor.status === "Active" ? (
                    <><UserX size={16} /> Deactivate</>
                  ) : (
                    <><UserCheck size={16} /> Activate</>
                  )}
                </button>

              </div>

            </div>

          ))

        ) : (
          <p className="no-donors">No donors found.</p>
        )}

      </div>

    </div>
  );
}

export default ManageDonors;