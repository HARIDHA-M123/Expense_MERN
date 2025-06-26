const Expense = require('../models/Expense');

const getExpenses = async (req, res) => {
    try {
        const expenses = await Expense.find();
        res.json(expenses);
    } catch (error) {
        res.status(500).json({ message: 'server error' });
    }
};

const createExpenses = async (req, res) => {
    const { title, amount } = req.body;
    try {
        const newExpense = new Expense({ title, amount });
        await newExpense.save();
        res.status(201).json(newExpense);
    } catch (error) {
        res.status(500).json({ message: "server error" });
    }
};

const deleteExpense = async (req, res) => {
    const { id } = req.params;
    try {
        await Expense.findByIdAndDelete(id);
        res.json({ message: "Expense deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "error deleting expenses" });
    }
};

const updateExpense = async (req, res) => {
    const { id } = req.params;
    const { title, amount } = req.body;
    try {
        const update = await Expense.findByIdAndUpdate(
            id,
            { title, amount },
            { new: true }
        );
        res.json(update);
    } catch (error) {
        res.status(500).json({ message: 'Error updating expenses' });
    }
};

module.exports = { getExpenses, createExpenses, deleteExpense, updateExpense };