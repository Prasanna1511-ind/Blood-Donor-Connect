import React from 'react'
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'
import '../styles/Contact.css'

function Contact() {

  return (
    <div className="contact-page">

      {/* Hero Section */}

      <section className="contact-hero">

        <span>GET IN TOUCH</span>

        <h1>Contact <span>Us</span></h1>

        <p>
          Have questions or need assistance?
          We would love to hear from you.
        </p>

      </section>

      {/* Contact Content */}

      <section className="contact-section">

        {/* Contact Information */}

        <div className="contact-info">

          <h2>Let's Connect</h2>

          <p>
            Get in touch with the Blood Donor Connect
            team for enquiries and support.
          </p>

          <div className="contact-info-card">
            <Mail size={25} />
            <div>
              <h3>Email</h3>
              <p>Official email coming soon</p>
            </div>
          </div>

          <div className="contact-info-card">
            <Phone size={25} />
            <div>
              <h3>Phone</h3>
              <p>Official contact number coming soon</p>
            </div>
          </div>

          <div className="contact-info-card">
            <MapPin size={25} />
            <div>
              <h3>Location</h3>
              <p>Official address coming soon</p>
            </div>
          </div>

          <div className="contact-info-card">
            <MessageCircle size={25} />
            <div>
              <h3>Support</h3>
              <p>We are here to help you.</p>
            </div>
          </div>

        </div>

        {/* Contact Form */}

        <div className="contact-form-container">

          <h2>Send Us a Message</h2>

          <p>Fill out the form below to contact us.</p>

          <form className="contact-form">

            <div className="contact-field">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="contact-field">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="contact-field">
              <label>Subject</label>
              <input
                type="text"
                placeholder="Enter subject"
                required
              />
            </div>

            <div className="contact-field">
              <label>Message</label>
              <textarea
                rows="5"
                placeholder="Write your message..."
                required
              />
            </div>

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </section>

    </div>
  )
}

export default Contact