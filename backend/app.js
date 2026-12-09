require('dotenv').config();

const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home API
app.get('/', (req, res) => {
    res.send('Blood Donor Connect Backend is Running!');
});

// Authentication Routes
app.use('/api/auth', authRoutes);

module.exports = app;