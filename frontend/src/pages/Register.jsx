import React from 'react'
import { Link } from 'react-router-dom'
import { Droplet, Mail, LockKeyhole } from 'lucide-react'
import '../styles/Register.css'

function Register() {

  return (
    <div className="register-page">

      <div className="register-container">

        {/* Logo */}

        <div className="register-logo">
          <Droplet size={40} color="#DC2626" />
          <h2>Blood Donor Connect</h2>
        </div>

        {/* Heading */}

        <div className="register-heading">
          <h1>Create Account</h1>
          <p>Join our community and help save lives.</p>
        </div>

        {/* Registration Form */}

        <form className="register-form">

          <div className="register-field">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="register-field">
            <label>Email Address</label>
            <div className="register-input">
              <Mail size={20} />
              <input
                type="email"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div className="register-field">
            <label>Phone Number</label>
            <input
              type="tel"
              placeholder="Enter your phone number"
              required
            />
          </div>

          <div className="register-field">
            <label>Register As</label>
            <select defaultValue="" required>
              <option value="" disabled>Select your role</option>
              <option value="donor">Blood Donor</option>
              <option value="patient">Patient</option>
              <option value="hospital">Hospital</option>
            </select>
          </div>

          <div className="register-field">
            <label>Blood Group</label>
            <select defaultValue="">
              <option value="">Select Blood Group</option>
              <option>A+</option>
              <option>A-</option>
              <option>B+</option>
              <option>B-</option>
              <option>AB+</option>
              <option>AB-</option>
              <option>O+</option>
              <option>O-</option>
            </select>
          </div>

          <div className="register-field">
            <label>City / Location</label>
            <input
              type="text"
              placeholder="Enter your city"
              required
            />
          </div>

          <div className="register-field">
            <label>Password</label>
            <div className="register-input">
              <LockKeyhole size={20} />
              <input
                type="password"
                placeholder="Create a password"
                required
              />
            </div>
          </div>

          <div className="register-field">
            <label>Confirm Password</label>
            <div className="register-input">
              <LockKeyhole size={20} />
              <input
                type="password"
                placeholder="Confirm your password"
                required
              />
            </div>
          </div>

          <button type="submit" className="register-submit">
            Create Account
          </button>

        </form>

        {/* Login Link */}

        <div className="register-login">
          <p>
            Already have an account?
            <Link to="/login"> Login</Link>
          </p>
        </div>

        <Link to="/" className="register-home">
          ← Back to Home
        </Link>

      </div>

    </div>
  )
}

export default Register