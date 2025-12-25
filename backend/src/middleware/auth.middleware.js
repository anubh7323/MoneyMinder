const User = require('../models/User');

const authMiddleware = (req, res, next) => {
    // MVP: Simplified Auth using a header 'x-user-id'
    // In a real app, this would verify a JWT token from the Authorization header

    const userId = req.headers['x-user-id'];

    if (!userId) {
        return res.status(401).json({ message: 'Unauthorized: No User ID provided' });
    }

    const user = User.findById(userId);
    if (!user) {
        return res.status(401).json({ message: 'Unauthorized: Invalid User ID' });
    }

    req.user = user;
    next();
};

module.exports = authMiddleware;
