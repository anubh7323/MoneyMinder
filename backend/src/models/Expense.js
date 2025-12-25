const { readDB, writeDB } = require('../config/db');

class Expense {
    static create({ title, amount, category, date, userId }) {
        const db = readDB();
        const newExpense = {
            _id: Date.now().toString(),
            title,
            amount: parseFloat(amount),
            category,
            date,
            userId,
            createdAt: new Date().toISOString()
        };
        db.expenses.push(newExpense);
        writeDB(db);
        return newExpense;
    }

    static findByUserId(userId) {
        const db = readDB();
        // Return expenses sorted by date (descending)
        return db.expenses
            .filter(expense => expense.userId === userId)
            .sort((a, b) => new Date(b.date) - new Date(a.date));
    }
}

module.exports = Expense;
