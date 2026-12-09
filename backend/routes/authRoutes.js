const express = require('express');

const router = express.Router();

const {
    registerUser,
    loginUser
} = require('../controllers/userController');

const verifyToken = require('../middleware/authMiddleware');

// Registration API
router.post('/register', registerUser);

// Login API
router.post('/login', loginUser);

// Protected API
router.get('/profile', verifyToken, (req, res) => {
    res.status(200).json({
        message: 'Access granted!',
        user: req.user
    });
});

module.exports = router;