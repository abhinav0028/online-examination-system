const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(helmet()); // Security headers
app.use(cors()); // Allow Cross-Origin Resource Sharing
app.use(express.json()); // Parse JSON bodies

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/tests', require('./routes/testRoutes'));
app.use('/api/tests/:testId/questions', require('./routes/questionRoutes').testQuestionRouter);
app.use('/api/questions', require('./routes/questionRoutes').questionOpRouter);
app.use('/api/results', require('./routes/resultRoutes'));

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Online Examination System API is running.' });
});

// Error handling middleware
app.use((err, req, res, next) => {

  console.error(err.stack);
  res.status(500).json({
    message: 'An internal server error occurred.',
    error: process.env.NODE_ENV === 'development' ? err.message : {}
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
