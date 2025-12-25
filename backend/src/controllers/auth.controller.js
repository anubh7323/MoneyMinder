const User = require('../models/User');

exports.signup = (req, res) => {
    try {
        const { email, password, confirmPassword } = req.body;

        // 1. Validations
        if (!email || !password || !confirmPassword) {
            return res.status(400).json({ message: 'All fields are required' });
        }
        if (password !== confirmPassword) {
            return res.status(400).json({ message: 'Passwords do not match' });
        }
        if (password.length < 6) {
            return res.status(400).json({ message: 'Password must be at least 6 characters' });
        }

        // 2. Check overlap
        const existingUser = User.findByEmail(email);
        if (existingUser) {
            return res.status(409).json({ message: 'User already exists' });
        }

        // 3. Create user
        const user = User.create({ email, password });

        // 4. Return success (no token for MVP)
        res.status(201).json({
            message: 'User created successfully',
            user: {
                _id: user._id,
                email: user.email
            }
        });

    } catch (error) {
        console.error('Signup Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.login = (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Find user
        const user = User.findByEmail(email);
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // 2. Check password (direct comparison for MVP)
        if (user.password !== password) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // 3. Return success
        res.status(200).json({
            message: 'Login successful',
            user: {
                _id: user._id,
                email: user.email
            }
        });

    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
