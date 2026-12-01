import React from 'react'
import { Link } from 'react-router-dom'
import { Droplet, Mail } from 'lucide-react'
import '../styles/ForgotPassword.css'

function ForgotPassword() {

  return (
    <div className="forgot-page">

      <div className="forgot-container">

        <div className="forgot-logo">
          <Droplet size={40} color="#DC2626" />
          <h2>Blood Donor Connect</h2>
        </div>

        <div className="forgot-heading">
          <h1>Forgot Password?</h1>
          <p>
            Don't worry! Enter your registered email
            address to reset your password.
          </p>
        </div>

        <form className="forgot-form">

          <label>Email Address</label>

          <div className="forgot-input">
            <Mail size={20} />

            <input
              type="email"
              placeholder="Enter your registered email"
              required
            />
          </div>

          <button type="submit">
            Send Reset Link
          </button>

        </form>

        <Link to="/login" className="forgot-back">
          ← Back to Login
        </Link>

      </div>

    </div>
  )
}

export default ForgotPassword