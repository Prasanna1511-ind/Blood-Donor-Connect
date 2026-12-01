import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
import About from './pages/About'
import Contact from './pages/Contact'
import DonorDashboard from './pages/DonorDashboard'
import DonorProfile from './pages/DonorProfile';
import DonorAvailability from './pages/DonorAvailability';
import BloodRequests from './pages/BloodRequests';
import SearchDonors from './pages/SearchDonors';
import RequestHistory from './pages/RequestHistory';
import Notifications from './pages/Notifications';
import PatientDashboard from './pages/PatientDashboard';
import PatientProfile from './pages/PatientProfile';
import PatientRequestTracking from './pages/PatientRequestTracking';
import HospitalDashboard from './pages/HospitalDashboard';
import HospitalProfile from './pages/HospitalProfile';
import ManageBloodRequests from './pages/ManageBloodRequests';
import AdminDashboard from './pages/AdminDashboard';
import ManageDonors from './pages/ManageDonors';
import ManagePatients from './pages/ManagePatients';
import ManageHospitals from './pages/ManageHospitals';
import AdminManageBloodRequests from './pages/AdminManageBloodRequests'

function HowItWorks() {
  return <h1>How It Works</h1>
}

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/donor-dashboard" element={<DonorDashboard />} />
        <Route path="/donor-profile" element={<DonorProfile />} />
        <Route path="/donor-availability" element={<DonorAvailability />} />
        <Route path="/blood-requests" element={<BloodRequests />} />
        <Route path="/search-donors" element={<SearchDonors />} />
        <Route path="/request-history" element={<RequestHistory />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/patient-dashboard" element={<PatientDashboard />} />
        <Route path="/patient-profile" element={<PatientProfile />} />
        <Route path="/patient-request-tracking" element={<PatientRequestTracking />} />
        <Route path="/hospital-dashboard" element={<HospitalDashboard />} />
        <Route path="/hospital-profile" element={<HospitalProfile />} />
        <Route path="/manage-blood-requests" element={<ManageBloodRequests />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/manage-donors" element={<ManageDonors />} />
        <Route path="/manage-patients" element={<ManagePatients />} />
        <Route path="/manage-hospitals" element={<ManageHospitals />} />
        <Route path="/admin-manage-blood-requests" element={<AdminManageBloodRequests />} />
      </Routes>
    </>
  )
}

export default App