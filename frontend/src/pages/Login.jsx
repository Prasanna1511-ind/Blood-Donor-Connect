import React from 'react'
import { Link } from 'react-router-dom'
import { Droplet, Mail, LockKeyhole } from 'lucide-react'
import '../styles/Login.css'

function Login() {

  return (
    <div className="login-page">

      <div className="login-container">

        {/* Logo */}

        <div className="login-logo">
          <Droplet size={40} color="#DC2626" />
          <h2>Blood Donor Connect</h2>
        </div>

        {/* Heading */}

        <div className="login-heading">
          <h1>Welcome Back!</h1>
          <p>Login to continue saving lives.</p>
        </div>

        {/* Login Form */}

        <form className="login-form">

          <div className="login-input-group">
            <label>Email Address</label>

            <div className="login-input">
              <Mail size={20} />

              <input
                type="email"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div className="login-input-group">
            <label>Password</label>

            <div className="login-input">
              <LockKeyhole size={20} />

              <input
                type="password"
                placeholder="Enter your password"
                required
              />
            </div>
          </div>

          {/* Remember & Forgot Password */}

          <div className="login-options">

            <label>
              <input type="checkbox" />
              Remember Me
            </label>

            <Link to="/forgot-password">
              Forgot Password?
            </Link>

          </div>

          <button type="submit" className="login-submit">
            Login
          </button>

        </form>

        {/* Register Link */}

        <div className="login-register">
          <p>
            Don't have an account?
            <Link to="/register"> Register Now</Link>
          </p>
        </div>

        <Link to="/" className="back-home">
          ← Back to Home
        </Link>

      </div>

    </div>
  )
}

export default Login