import React from 'react'
import {
  Heart,
  Target,
  Eye,
  Users,
  Droplet,
  ShieldCheck
} from 'lucide-react'

import '../styles/About.css'

function About() {

  return (
    <div className="about-page">

      {/* Hero Section */}

      <section className="about-hero">

        <span>ABOUT OUR PLATFORM</span>

        <h1>Connecting Donors, <br />
          <span>Saving Lives</span>
        </h1>

        <p>
          Blood Donor Connect is a platform designed to
          connect blood donors with people who need
          blood during emergencies.
        </p>

      </section>

      {/* Introduction */}

      <section className="about-intro">

        <div className="about-intro-icon">
          <Droplet size={55} />
        </div>

        <div className="about-intro-content">

          <h2>Who We Are</h2>

          <p>
            Blood Donor Connect is a web-based application
            that helps connect voluntary blood donors,
            patients and hospitals through a common platform.
          </p>

          <p>
            Our goal is to make donor searching easier,
            improve communication and help people find
            potential blood donors based on blood group
            and location.
          </p>

        </div>

      </section>

      {/* Mission and Vision */}

      <section className="about-mission">

        <div className="about-heading">
          <span>OUR PURPOSE</span>
          <h2>Mission & Vision</h2>
        </div>

        <div className="mission-container">

          <div className="mission-card">

            <div className="mission-icon">
              <Target size={35} />
            </div>

            <h3>Our Mission</h3>

            <p>
              To provide a simple and accessible platform
              that connects blood donors with people
              searching for blood.
            </p>

          </div>

          <div className="mission-card">

            <div className="mission-icon">
              <Eye size={35} />
            </div>

            <h3>Our Vision</h3>

            <p>
              To build a connected community where
              voluntary blood donation becomes easier
              and more accessible.
            </p>

          </div>

        </div>

      </section>

      {/* Objectives */}

      <section className="about-objectives">

        <div className="about-heading">
          <span>WHAT WE AIM TO DO</span>
          <h2>Our Objectives</h2>
        </div>

        <div className="objectives-container">

          <div className="objective-card">
            <Heart size={32} />
            <h3>Save Lives</h3>
            <p>Help connect people who need blood with potential donors.</p>
          </div>

          <div className="objective-card">
            <Users size={32} />
            <h3>Build Community</h3>
            <p>Encourage voluntary blood donation and community participation.</p>
          </div>

          <div className="objective-card">
            <ShieldCheck size={32} />
            <h3>Protect Information</h3>
            <p>Design the platform with appropriate privacy and security measures.</p>
          </div>

        </div>

      </section>

    </div>
  )
}

export default About