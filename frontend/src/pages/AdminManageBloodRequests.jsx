import { useState } from 'react'
import { Search, ClipboardList } from 'lucide-react'
import '../styles/AdminManageBloodRequests.css'

function AdminManageBloodRequests() {

  const [requests, setRequests] = useState([
    {
      id: 1,
      patient: 'Arun Kumar',
      bloodGroup: 'O+',
      units: 2,
      hospital: 'KMCH Hospital',
      city: 'Coimbatore',
      date: '2026-12-05',
      status: 'Pending'
    },
    {
      id: 2,
      patient: 'Priya',
      bloodGroup: 'B+',
      units: 1,
      hospital: 'City Hospital',
      city: 'Tiruppur',
      date: '2026-12-06',
      status: 'Accepted'
    },
    {
      id: 3,
      patient: 'Rahul',
      bloodGroup: 'A+',
      units: 3,
      hospital: 'Government Hospital',
      city: 'Erode',
      date: '2026-12-07',
      status: 'Completed'
    },
    {
      id: 4,
      patient: 'Divya',
      bloodGroup: 'AB+',
      units: 1,
      hospital: 'KMCH Hospital',
      city: 'Coimbatore',
      date: '2026-12-08',
      status: 'Rejected'
    }
  ])

  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')

  const updateStatus = (id, newStatus) => {
    setRequests(prev =>
      prev.map(request =>
        request.id === id
          ? { ...request, status: newStatus }
          : request
      )
    )
  }

  const filteredRequests = requests.filter(request => {
    const matchesSearch =
      request.patient.toLowerCase().includes(search.toLowerCase()) ||
      request.hospital.toLowerCase().includes(search.toLowerCase())

    const matchesStatus =
      filterStatus === 'All' || request.status === filterStatus

    return matchesSearch && matchesStatus
  })

  return (
    <div className="admin-requests-page">

      <div className="admin-requests-header">
        <div>
          <h1>Manage Blood Requests</h1>
          <p>Monitor and manage all blood requests.</p>
        </div>

        <ClipboardList size={35} />
      </div>

      <div className="admin-request-stats">
        <div className="request-stat-card">
          <h3>{requests.length}</h3>
          <p>Total Requests</p>
        </div>

        <div className="request-stat-card">
          <h3>{requests.filter(r => r.status === 'Pending').length}</h3>
          <p>Pending</p>
        </div>

        <div className="request-stat-card">
          <h3>{requests.filter(r => r.status === 'Accepted').length}</h3>
          <p>Accepted</p>
        </div>

        <div className="request-stat-card">
          <h3>{requests.filter(r => r.status === 'Completed').length}</h3>
          <p>Completed</p>
        </div>
      </div>

      <div className="admin-request-controls">

        <div className="admin-request-search">
          <Search size={20} />

          <input
            type="text"
            placeholder="Search patient or hospital..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <select
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Accepted">Accepted</option>
          <option value="Completed">Completed</option>
          <option value="Rejected">Rejected</option>
        </select>

      </div>

      <div className="admin-request-list">

        {filteredRequests.length > 0 ? (
          filteredRequests.map(request => (

            <div className="admin-request-card" key={request.id}>

              <div className="admin-request-info">

                <h3>{request.patient}</h3>

                <p>
                  Request ID: #{request.id}
                </p>

                <p>
                  Blood Group: <strong>{request.bloodGroup}</strong>
                </p>

                <p>
                  Units Required: {request.units}
                </p>

                <p>
                  Hospital: {request.hospital}
                </p>

                <p>
                  City: {request.city}
                </p>

                <p>
                  Required Date: {request.date}
                </p>

              </div>

              <div className="admin-request-actions">

                <span className={`request-status ${request.status.toLowerCase()}`}>
                  {request.status}
                </span>

                <select
                  value={request.status}
                  onChange={e =>
                    updateStatus(request.id, e.target.value)
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="Accepted">Accepted</option>
                  <option value="Completed">Completed</option>
                  <option value="Rejected">Rejected</option>
                </select>

              </div>

            </div>

          ))
        ) : (
          <p className="no-admin-requests">
            No blood requests found.
          </p>
        )}

      </div>

    </div>
  )
}

export default AdminManageBloodRequests