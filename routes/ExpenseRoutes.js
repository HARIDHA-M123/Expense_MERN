const express = require('express');
const router = express.Router();
const {
  getExpenses,
  createExpenses,
  deleteExpense,updateExpense,
} = require('../controllers/ExpenseController');
router.get('/expenses', getExpenses);
router.post('/expenses', createExpenses);
router.delete('/expenses/:id', deleteExpense);
router.put('/expenses/:id', updateExpense);
module.exports = router;git 