const express = require('express');
const cors = require('cors');
const expenseRoutes = require('./routes/ExpenseRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/expenses', expenseRoutes);

app.get('/', (req, res) => {
  res.send('Welcome to the JSON Page');
});

app.listen(3000, () => console.log('Server running on port 3000'));
