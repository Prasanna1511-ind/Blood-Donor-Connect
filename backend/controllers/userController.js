const bcrypt = require('bcryptjs');

const {
    createUser,
    findUserByEmail
} = require('../models/userModel');

// Register User
const registerUser = async (req, res) => {
    try {
        const {
            full_name,
            email,
            phone,
            password,
            role
        } = req.body;

        // Check required fields
        if (!full_name || !email || !phone || !password || !role) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        // Allow only public registration roles
        const allowedRoles = ['DONOR', 'PATIENT', 'HOSPITAL'];

        if (!allowedRoles.includes(role)) {
            return res.status(400).json({
                message: 'Invalid user role'
            });
        }

        // Validate email
        const normalizedEmail = email.trim().toLowerCase();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(normalizedEmail)) {
            return res.status(400).json({
                message: 'Invalid email address'
            });
        }

        // Validate password
        if (password.length < 8) {
            return res.status(400).json({
                message: 'Password must contain at least 8 characters'
            });
        }

        // Check existing email
        const existingUser = await findUserByEmail(normalizedEmail);

        if (existingUser) {
            return res.status(409).json({
                message: 'Email already registered'
            });
        }

        // Hash password
        const password_hash = await bcrypt.hash(password, 10);

        // Create user
        const result = await createUser(
            full_name.trim(),
            normalizedEmail,
            phone.trim(),
            password_hash,
            role
        );

        return res.status(201).json({
            message: 'Registration successful',
            user: {
                user_id: result.insertId,
                full_name: full_name.trim(),
                email: normalizedEmail,
                role
            }
        });

    } catch (error) {
        console.error('Registration Error:', error.message);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

const jwt = require('jsonwebtoken');

// Login User
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check required fields
        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        // Find user by email
        const user = await findUserByEmail(email.trim().toLowerCase());

        if (!user) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        // Check account status
        if (!user.is_active) {
            return res.status(403).json({
                message: 'Your account is inactive'
            });
        }

        // Compare password
        const isPasswordValid = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            {
                user_id: user.user_id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1d'
            }
        );

        // Send successful response
        return res.status(200).json({
            message: 'Login successful',
            token: token,
            user: {
                user_id: user.user_id,
                full_name: user.full_name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error('Login Error:', error.message);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

module.exports = {
    registerUser,
    loginUser
};

