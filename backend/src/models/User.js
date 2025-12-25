const { readDB, writeDB } = require('../config/db');

class User {
    static create({ email, password }) {
        const db = readDB();
        const newUser = {
            _id: Date.now().toString(), // Simple ID generation
            email,
            password, // Plain text for MVP as requested
            createdAt: new Date().toISOString()
        };

        db.users.push(newUser);
        writeDB(db);

        return newUser;
    }

    static findByEmail(email) {
        const db = readDB();
        return db.users.find(user => user.email === email);
    }

    static findById(id) {
        const db = readDB();
        return db.users.find(user => user._id === id);
    }
}

module.exports = User;
