import React, { useState } from "react";
import { Search, MapPin, Droplet, User, Phone } from "lucide-react";
import "../styles/SearchDonors.css";

function SearchDonors() {
  const [bloodGroup, setBloodGroup] = useState("");
  const [city, setCity] = useState("");

  const [donors] = useState([
    {
      id: 1,
      name: "Arun Kumar",
      bloodGroup: "O+",
      city: "Coimbatore",
      available: true,
    },
    {
      id: 2,
      name: "Rahul",
      bloodGroup: "A+",
      city: "Tiruppur",
      available: true,
    },
    {
      id: 3,
      name: "Karthik",
      bloodGroup: "O+",
      city: "Coimbatore",
      available: false,
    },
  ]);

  const filteredDonors = donors.filter((donor) => {
    return (
      (bloodGroup === "" || donor.bloodGroup === bloodGroup) &&
      (city === "" ||
        donor.city.toLowerCase().includes(city.toLowerCase())) &&
      donor.available
    );
  });

  return (
    <div className="search-donors-page">

      <div className="search-heading">
        <h1>Search Blood Donors</h1>
        <p>Find potential donors based on blood group and location.</p>
      </div>

      <div className="donor-search-box">

        <div className="search-field">
          <Droplet />
          <select
            value={bloodGroup}
            onChange={(e) => setBloodGroup(e.target.value)}
          >
            <option value="">All Blood Groups</option>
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

        <div className="search-field">
          <MapPin />
          <input
            type="text"
            placeholder="Enter city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </div>

        <button className="donor-search-btn">
          <Search size={18} />
          Search
        </button>

      </div>

      <div className="donor-results">
        <h2>Available Donors ({filteredDonors.length})</h2>

        {filteredDonors.length > 0 ? (
          <div className="donor-grid">

            {filteredDonors.map((donor) => (
              <div className="donor-card" key={donor.id}>

                <div className="donor-avatar">
                  <User size={30} />
                </div>

                <h3>{donor.name}</h3>

                <p>
                  <Droplet size={17} />
                  Blood Group: {donor.bloodGroup}
                </p>

                <p>
                  <MapPin size={17} />
                  {donor.city}
                </p>

                <span className="donor-available">
                  Available
                </span>

                <button className="contact-donor-btn">
                  <Phone size={16} />
                  Contact Donor
                </button>

              </div>
            ))}

          </div>
        ) : (
          <p className="no-donors">
            No available donors found.
          </p>
        )}

      </div>

    </div>
  );
}

export default SearchDonors;