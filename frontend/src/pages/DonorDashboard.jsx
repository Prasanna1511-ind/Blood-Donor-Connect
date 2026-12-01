import React from 'react'
import { Link } from 'react-router-dom'

import {
  LayoutDashboard,
  User,
  Heart,
  Droplet,
  Clock,
  Bell,
  Settings,
  LogOut,
  Users,
  CalendarHeart
} from 'lucide-react'

import '../styles/DonorDashboard.css'

function DonorDashboard() {

  return (

    <div className="donor-dashboard">

      {/* Sidebar */}

      <aside className="donor-sidebar">

        <div className="donor-brand">
          <Droplet size={30} />
          <h2>Blood Donor</h2>
        </div>

        <nav className="donor-nav">

          <Link to="/donor-dashboard" className="active">
            <LayoutDashboard size={20} />
            Dashboard
          </Link>

          <Link to="/donor-profile">
            <User size={20} />
            My Profile
          </Link>

          <Link to="/donor-availability">
            <Heart size={20} />
            Availability
          </Link>

          <Link to="/donor-requests">
            <Droplet size={20} />
            Blood Requests
          </Link>

          <Link to="/donation-history">
            <Clock size={20} />
            Donation History
          </Link>

          <Link to="/notifications">
            <Bell size={20} />
            Notifications
          </Link>

        </nav>

        <Link to="/" className="donor-logout">
          <LogOut size={20} />
          Logout
        </Link>

      </aside>

      {/* Main Content */}

      <main className="donor-main">

        {/* Header */}

        <header className="donor-header">

          <div>
            <h1>Donor Dashboard</h1>
            <p>Welcome back! Thank you for helping save lives.</p>
          </div>

          <div className="donor-user">
            <div className="donor-avatar">
              <User size={25} />
            </div>

            <div>
              <h3>Donor</h3>
              <p>Blood Donor</p>
            </div>
          </div>

        </header>

        {/* Welcome Banner */}

        <section className="donor-welcome">

          <div>
            <h2>Be a Hero, Save a Life!</h2>

            <p>
              Your willingness to donate blood can
              make a meaningful difference.
            </p>
          </div>

          <Heart size={55} />

        </section>

        {/* Statistics */}

        <section className="donor-stats">

          <div className="donor-stat-card">
            <Droplet size={30} />
            <h2>O+</h2>
            <p>Blood Group</p>
          </div>

          <div className="donor-stat-card">
            <Heart size={30} />
            <h2>0</h2>
            <p>Total Donations</p>
          </div>

          <div className="donor-stat-card">
            <CalendarHeart size={30} />
            <h2>Not Set</h2>
            <p>Last Donation</p>
          </div>

          <div className="donor-stat-card">
            <Users size={30} />
            <h2>0</h2>
            <p>Requests Received</p>
          </div>

        </section>

        {/* Availability */}

        <section className="donor-availability">

          <h2>Donation Availability</h2>

          <div className="availability-box">

            <div>
              <h3>Your Availability Status</h3>
              <p>Update your availability when you are ready to donate.</p>
            </div>

            <span className="availability-status">
              Not Set
            </span>

          </div>

        </section>

        {/* Recent Requests */}

        <section className="donor-recent">

          <h2>Recent Blood Requests</h2>

          <div className="empty-requests">

            <Droplet size={40} />

            <h3>No Requests Yet</h3>

            <p>
              New blood requests will appear here
              when they become available.
            </p>

          </div>

        </section>

      </main>

    </div>

  )
}

export default DonorDashboard