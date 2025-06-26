const express = require('express');
const router = express.Router();

let expenses = []; // In-memory array for demo

// Get all expenses
router.get('/', (req, res) => {
  res.json(expenses);
});

// Add a new expense
router.post('/', (req, res) => {
  const { title, amount } = req.body;
  const newExpense = {
    _id: Date.now().toString(),
    title,
    amount: Number(amount)
  };
  expenses.push(newExpense);
  res.json(newExpense);
});

// Update an expense
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { title, amount } = req.body;
  const expense = expenses.find(e => e._id === id);
  if (expense) {
    expense.title = title;
    expense.amount = Number(amount);
    res.json(expense);
  } else {
    res.status(404).json({ error: 'Expense not found' });
  }
});

// Delete an expense
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  expenses = expenses.filter(e => e._id !== id);
  res.json({ success: true });
});

module.exports = router;