import { Link } from 'react-router-dom'
import {
  Droplet,
  Heart,
  Users,
  Activity,
  UserPlus,
  Search,
  Handshake,
  MapPin,
  ShieldCheck,
  Clock,
  MessageCircle,
  Mail,
  Phone
} from 'lucide-react'
import '../styles/Home.css'

function Home() {
  return (
    <main>
      <section className="hero-section">

        {/* Left Content */}
        <div className="hero-content">

          <span className="hero-tag">
            <Heart size={16} />
            Be a Hero. Donate Blood.
          </span>

          <h1>
            Every Drop of Blood
            <span> Can Save a Life.</span>
          </h1>

          <p>
            Your one donation can bring hope to someone in need.
            Join our community and help connect blood donors
            with people who need blood.
          </p>

          <div className="hero-buttons">
            <Link to="/search-donors" className="primary-btn">
              Find Blood Donors
            </Link>

            <Link to="/register" className="secondary-btn">
              Become a Donor
            </Link>
          </div>

          <div className="hero-stats">

            <div className="stat-item">
              <Users size={24} />
              <div>
                <h3>Join Us</h3>
                <p>Our Donor Community</p>
              </div>
            </div>

            <div className="stat-item">
              <Activity size={24} />
              <div>
                <h3>Save Lives</h3>
                <p>One Donation Matters</p>
              </div>
            </div>

          </div>
        </div>

        {/* Right Content */}
        <div className="hero-visual">

          <div className="blood-circle">
            <Droplet size={120} fill="#DC2626" color="#DC2626" />
            <div className="heart-icon">
              <Heart size={35} fill="white" color="white" />
            </div>
          </div>

          <div className="floating-card">
            <Heart size={22} color="#DC2626" />
            <div>
              <h4>Donate Blood</h4>
              <p>Give someone another chance at life.</p>
            </div>
          </div>

        </div>

      </section>
      {/* Emergency Blood Search Section */}

<section className="blood-search-section">

  <div className="search-heading">
    <span>EMERGENCY BLOOD REQUEST</span>
    <h2>Find Blood Donors Near You</h2>
    <p>
      Search for available blood donors in your area.
      Your search could help save a life.
    </p>
  </div>

  <div className="search-container">

    <div className="search-field">
      <label>Blood Group</label>

      <select defaultValue="">
        <option value="" disabled>Select Blood Group</option>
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

    <div className="search-field">
      <label>Your Location</label>

      <input
        type="text"
        placeholder="Enter your city or area"
      />
    </div>

    <button type="button" className="search-btn">
      Search Donors
    </button>

  </div>

</section>

{/* How It Works Section */}

<section className="how-it-works">

  <div className="how-heading">
    <span>HOW IT WORKS</span>
    <h2>Saving Lives Made Simple</h2>
    <p>
      Three simple steps to connect blood donors
      with people who need help.
    </p>
  </div>

  <div className="steps-container">

    {/* Step 1 */}

    <div className="step-card">

      <div className="step-icon">
        <UserPlus size={35} />
      </div>

      <span className="step-number">01</span>

      <h3>Register</h3>

      <p>
        Create your account and register as a blood
        donor or someone looking for blood.
      </p>

    </div>

    {/* Step 2 */}

    <div className="step-card">

      <div className="step-icon">
        <Search size={35} />
      </div>

      <span className="step-number">02</span>

      <h3>Search</h3>

      <p>
        Search for available blood donors based
        on blood group and location.
      </p>

    </div>

    {/* Step 3 */}

    <div className="step-card">

      <div className="step-icon">
        <Handshake size={35} />
      </div>

      <span className="step-number">03</span>

      <h3>Connect</h3>

      <p>
        Connect with potential donors and coordinate
        through the appropriate hospital.
      </p>

    </div>

  </div>

</section>
{/* Blood Groups Section */}

<section className="blood-groups-section">

  <div className="blood-groups-heading">
    <span>AVAILABLE BLOOD TYPES</span>
    <h2>Explore Blood Groups</h2>
    <p>
      Every blood group matters. Every donor can make a difference.
    </p>
  </div>

  <div className="blood-groups-container">

    {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((group) => (

      <div className="blood-group-card" key={group}>

        <div className="blood-drop">🩸</div>

        <h3>{group}</h3>

        <p>Blood Group</p>

      </div>

    ))}

  </div>

</section>

{/* Why Choose Us Section */}

<section className="why-choose-section">

  <div className="why-heading">
    <span>WHY CHOOSE US</span>
    <h2>Why Blood Donor Connect?</h2>
    <p>
      Making blood donation easier, faster and more accessible.
    </p>
  </div>

  <div className="features-container">

    <div className="feature-card">
      <div className="feature-icon">
        <Clock size={32} />
      </div>
      <h3>Quick Donor Search</h3>
      <p>
        Find potential blood donors quickly based on
        blood group and availability.
      </p>
    </div>

    <div className="feature-card">
      <div className="feature-icon">
        <MapPin size={32} />
      </div>
      <h3>Location-Based Search</h3>
      <p>
        Discover potential donors in nearby areas
        using location-based search.
      </p>
    </div>

    <div className="feature-card">
      <div className="feature-icon">
        <MessageCircle size={32} />
      </div>
      <h3>Easy Communication</h3>
      <p>
        Connect with potential donors and coordinate
        through the appropriate hospital.
      </p>
    </div>

    <div className="feature-card">
      <div className="feature-icon">
        <ShieldCheck size={32} />
      </div>
      <h3>Secure Platform</h3>
      <p>
        We aim to protect donor and patient
        information through secure access.
      </p>
    </div>

  </div>

</section>
{/* Footer Section */}

<footer className="footer">

  <div className="footer-container">

    {/* About Us */}

    <div className="footer-column">
      <h2>🩸 Blood Donor Connect</h2>

      <p>
        Connecting blood donors with people in need.
        Together, we can make a difference and help
        save lives through blood donation.
      </p>
    </div>

    {/* Quick Links */}

    <div className="footer-column">
      <h3>Quick Links</h3>

      <Link to="/">Home</Link>
      <Link to="/about">About Us</Link>
      <Link to="/how-it-works">How It Works</Link>
      <Link to="/contact">Contact</Link>
      <Link to="/login">Login</Link>
    </div>

    {/* Contact */}

    <div className="footer-column">
      <h3>Contact Us</h3>

      <p>
        <Mail size={17} /> support@blooddonorconnect.com
      </p>

      <p>
        <Phone size={17} /> +91 98765 43210
      </p>

      <p>
        <MapPin size={17} /> Tamil Nadu, India
      </p>
    </div>

    {/* Social Media */}

    <div className="footer-column">
      <h3>Follow Us</h3>

      <div className="social-links">
            <span>Stay Connected With Us ❤️</span>
        </div>
    </div>

  </div>

  <div className="footer-bottom">
    <p>
      © 2026 Blood Donor Connect. All Rights Reserved.
    </p>
  </div>

</footer>

    </main>
  )
}

export default Home