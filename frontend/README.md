# Blood Donor Connect

Blood Donor Connect is a web-based application designed to connect blood donors, patients and hospitals through a single platform.

The main goal of this project is to make blood donor discovery easier, organise blood requests and help users track request progress.

The application provides separate interfaces for Donors, Patients, Hospitals and Administrators.

---

# Project Overview

Finding suitable blood donors during emergencies can be difficult and time-consuming.

Blood Donor Connect aims to simplify this process by providing a central platform where:

- Donors can manage their profiles and availability.
- Patients can submit blood requests and track their progress.
- Hospitals can manage and monitor blood requests.
- Administrators can manage users, hospitals and requests.

---

# Project Objectives

- Make blood donor discovery easier.
- Provide a centralised blood request management system.
- Allow donors to manage their availability.
- Help patients track their blood requests.
- Enable hospitals to manage blood requests.
- Provide administrative control over the platform.
- Build a user-friendly and responsive web application.

---

# Technologies Used

## Frontend

| Technology | Purpose |
|---|---|
| HTML5 | Structure of web pages |
| CSS3 | Styling and responsive design |
| JavaScript | Application logic |
| React.js | Building user interfaces |
| Vite | Frontend development and build tool |
| React Router DOM | Navigation between pages |
| Axios | Frontend-backend API communication |
| Lucide React | Icons |

## Planned Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime for the server |
| Express.js | Backend framework and API development |
| MySQL | Database management |
| REST API | Communication between frontend and backend |
| JWT | User authentication |
| bcrypt | Password hashing |

---

# User Roles

## 1. Donor

- View donor dashboard.
- Manage personal profile.
- Update blood donation availability.
- View blood requests.
- Search available donor information.
- Check request history.
- Receive notifications.

## 2. Patient

- View patient dashboard.
- Manage personal profile.
- Submit blood requests.
- Track blood request status.

## 3. Hospital

- View hospital dashboard.
- Manage hospital profile.
- View and manage blood requests.
- Update request progress.

## 4. Admin

- View admin dashboard.
- Manage donor accounts.
- Manage patient accounts.
- Manage hospital accounts.
- Monitor and manage blood requests.

---

# Project Structure

```text
Blood-Donor-Connect/
│
└── frontend/
    │
    ├── public/
    │
    ├── src/
    │   │
    │   ├── assets/
    │   ├── components/
    │   ├── pages/
    │   ├── layouts/
    │   ├── services/
    │   ├── context/
    │   ├── styles/
    │   │
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    │
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── vite.config.js
    └── README.md
```

## Folder Description

| Folder / File | Description |
|---|---|
| assets | Stores images and other resources. |
| components | Contains reusable UI components. |
| pages | Contains application pages. |
| layouts | Contains common page layouts. |
| services | Handles API communication. |
| context | Manages shared application state. |
| styles | Contains CSS files. |
| App.jsx | Main application component and routing. |
| main.jsx | Entry point of the React application. |
| index.css | Global CSS styling. |

---

# Application Pages

## Public Pages

- Home
- About Us
- How It Works
- Contact

## Authentication Pages

- Login
- Register
- Forgot Password

## Donor Pages

- Donor Dashboard
- Donor Profile
- Donor Availability
- Blood Requests
- Search Donors
- Request History
- Notifications

## Patient Pages

- Patient Dashboard
- Patient Profile
- Patient Request Tracking

## Hospital Pages

- Hospital Dashboard
- Hospital Profile
- Manage Blood Requests

## Admin Pages

- Admin Dashboard
- Manage Donors
- Manage Patients
- Manage Hospitals
- Admin Manage Blood Requests

---

# Installation and Setup

## Prerequisites

Install the following software:

- Node.js
- npm
- Visual Studio Code
- Git

## Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

## Step 2: Navigate to the Frontend Folder

```bash
cd Blood-Donor-Connect/frontend
```

## Step 3: Install Dependencies

```bash
npm install
```

## Step 4: Install Required Packages

```bash
npm install react-router-dom axios lucide-react
```

## Step 5: Start the Development Server

```bash
npm run dev
```

## Step 6: Open in Browser

Open the local development URL displayed in your terminal.

---

# Dependencies

| Package | Purpose |
|---|---|
| react | Builds user interfaces. |
| react-dom | Renders React components in the browser. |
| vite | Runs the development server and builds the application. |
| react-router-dom | Handles page navigation. |
| axios | Sends HTTP requests to APIs. |
| lucide-react | Provides reusable icons. |

---

# Application Workflow

1. User opens the Blood Donor Connect website.
2. User registers or logs in.
3. User accesses the appropriate role-based dashboard.
4. Donors manage their profiles and availability.
5. Patients submit blood requests and track progress.
6. Hospitals manage blood requests.
7. Administrators monitor users, hospitals and requests.

---

# Project Development Phases

| Phase | Description | Status |
|---|---|---|
| Phase 1 | Project Planning and Requirement Analysis | Completed |
| Phase 2 | Frontend UI Development using React | Completed |
| Phase 3 | Backend Development using Node.js and Express.js | Upcoming |
| Phase 4 | MySQL Database Design and Connectivity | Upcoming |
| Phase 5 | Frontend and Backend API Integration | Upcoming |
| Phase 6 | Authentication, Testing and Security | Upcoming |

---

# Current Development Status

## Completed

- React and Vite project setup.
- Frontend folder organisation.
- Public website pages.
- Login and registration UI.
- Donor dashboard and pages.
- Patient dashboard and pages.
- Hospital dashboard and pages.
- Admin dashboard and pages.
- React Router navigation.
- Responsive UI styling.
- Frontend interactions using React state.

## Upcoming

- Node.js backend setup.
- Express.js API development.
- MySQL database creation.
- User authentication using JWT.
- Backend integration using Axios.
- Real-time database operations.
- Testing and security improvements.

Note: Current frontend pages use sample data and local React state. Real authentication, API communication and permanent database storage will be implemented in the upcoming development phases.

---

# Future Enhancements

- Location-based donor search.
- Automated donor matching.
- Blood request notifications.
- Request status tracking.
- Secure user authentication.
- Real-time request updates.
- Donation history management.
- Improved hospital management.
- Advanced admin monitoring.

---

# Security and Medical Considerations

- User information must be protected.
- Passwords must be securely hashed.
- API access must be authenticated and authorised.
- Donor contact information must not be publicly exposed without appropriate consent.
- Blood compatibility and donor eligibility must be verified by qualified medical professionals.
- The application is intended to support donor discovery and request coordination, not replace medical decisions.

---

# Project Information

Project Name: Blood Donor Connect

Project Type: Full Stack Web Application

Frontend: React.js

Backend: Node.js and Express.js

Database: MySQL

API: REST API

Authentication: JWT

---

# Conclusion

Blood Donor Connect aims to provide a simple and organised platform for connecting blood donors, patients and hospitals.

Through this application, we aim to simplify donor discovery, improve blood request management and make communication between users more organised.

Our goal is to develop a complete, secure and user-friendly full-stack web application.

Developed with love using React.js.
