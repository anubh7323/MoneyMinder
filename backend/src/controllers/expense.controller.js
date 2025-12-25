const Expense = require('../models/Expense');

exports.addExpense = (req, res) => {
    try {
        const { title, amount, category, date } = req.body;
        const userId = req.user._id; // from auth middleware

        // Validations
        if (!title || !amount || !category || !date) {
            return res.status(400).json({ message: 'All fields are required' });
        }
        if (isNaN(amount) || amount <= 0) {
            return res.status(400).json({ message: 'Amount must be a positive number' });
        }

        const expense = Expense.create({
            title,
            amount,
            category,
            date,
            userId
        });

        res.status(201).json(expense);

    } catch (error) {
        console.error('Add Expense Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getExpenses = (req, res) => {
    try {
        const userId = req.user._id; // from auth middleware
        const expenses = Expense.findByUserId(userId);

        res.status(200).json(expenses);

    } catch (error) {
        console.error('Get Expenses Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
