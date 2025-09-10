require('dotenv').config();

const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/taskRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT||5000; 

app.use(cors());
app.use(express.json()); 

// Route
app.use('/api/tasks', taskRoutes);

app.get('/', (req, res) => {
  res.send('API is working correctly');
});

// Middleware
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

