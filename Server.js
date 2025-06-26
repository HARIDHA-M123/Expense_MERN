require('dotenv').config();
const express = require('express');
const app = express();
const connectDB=require('./config/db')
const expenseRoutes=require('./routes/ExpenseRoutes')
const cors=require('cors');
const PORT = process.env.PORT || 3000;
connectDB();
app.use(express.json());
app.use(cors());
app.use('/api',expenseRoutes);
app.get('/', (req, res) => {
  res.send('<h1>Welcome to the JSON Page</h1>');
});

app.get('/text', (req, res) => {
  res.type('text/plain');
  res.send('This is plain text.');
});

app.get('/json', (req, res) => {
  res.json({ message: 'Hello from JSON!', status: 'success' });
});

app.use((req, res) => {
  res.status(404).send('404 - Page not found');
});
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
