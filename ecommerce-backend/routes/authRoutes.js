const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit')

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    message: { message: 'Too many attempts, please try again later' },
    standardHeaders: true,
    legacyHeaders: false,
});

// --- Helper Function to Generate JWT ---
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d', // Token expires in 30 days
    });
};

// --- @desc   Register User ---
// --- @route  POST /api/auth/register ---
// --- @access Public ---
router.post('/register', authLimiter, async (req, res) => {
    const { name, email, password } = req.body;

    try {
        console.log('Register payload:', req.body);
        // Validate required fields
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Name, email and password are required' });
        }
        // Check if user already exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Optional: Validate password complexity
        if (password.length < 6) {
            return res.status(400).json({ message: 'Password must be at least 6 characters long' });
        }

        // Create new user
        const user = await User.create({
            name,
            email,
            password, // Password will be hashed by the pre-save middleware
        });

        // Respond with user details and token
        if (user) {
            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id),
            });
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error) {
        console.error('Registration Error:', error);
        res.status(500).json({ message: 'Server Error during registration', error: error.message });
    }
});

// --- @desc   Login User ---
// --- @route  POST /api/auth/login ---
// --- @access Public ---
router.post('/login', authLimiter, async (req, res) => {
    const { email, password } = req.body;

    try {
        if(!email || !password) {
            return res.status(400).json({ message: "Both Email and Password are required!" })
        }

        // Check for user email
        const user = await User.findOne({ email });

        // Check if user exists and compare passwords
        if (user && (await user.matchPassword(password))) {
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id),
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({ message: 'Server Error during login' });
    }
});

module.exports = router;