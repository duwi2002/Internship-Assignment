const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

/**
 * Mock user for demonstration purposes.
 * In a production app, this would be replaced by a database lookup.
 */
const MOCK_USER = {
    email: 'admin@example.com',
    password: 'password123'
};

/**
 * @route   POST /api/auth/login
 * @desc    Authenticate user and generate a JWT token
 * @access  Public
 */
router.post('/login', (req, res) => {
    const { email, password } = req.body;

    // Basic validation
    if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    // Check credentials
    if (email === MOCK_USER.email && password === MOCK_USER.password) {
        // Create token
        const token = jwt.sign(
            { email: MOCK_USER.email },
            process.env.JWT_SECRET || 'supersecret',
            { expiresIn: '1h' }
        );

        return res.status(200).json({
            success: true,
            user: { email: MOCK_USER.email },
            token
        });
    }

    return res.status(401).json({ success: false, message: 'Invalid credentials' });
});

module.exports = router;
