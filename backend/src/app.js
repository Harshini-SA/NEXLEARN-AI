const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(helmet());
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173', 'http://localhost:3001'],
  credentials: true
}));
app.use(express.json());

// Routes
const authRoutes = require('./routes/authRoutes');
const tutorRoutes = require('./routes/tutorRoutes');
const onboardingRoutes = require('./routes/onboardingRoutes');

// Standard API routes
app.use('/api/auth', authRoutes);
app.use('/api/v1/auth', authRoutes); // Compatibility with stashed version
app.use('/api/tutors', tutorRoutes);
app.use('/api/onboarding', onboardingRoutes);

// Agent proxy — forward to Python CrewAI service
app.use('/api/agent', async (req, res) => {
  try {
    const agentUrl = `http://localhost:8100${req.originalUrl}`;
    const response = await fetch(agentUrl, {
      method: req.method,
      headers: { 'Content-Type': 'application/json' },
      body: req.method !== 'GET' ? JSON.stringify(req.body) : undefined,
    });
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    // Agent service unavailable — return graceful fallback
    res.status(200).json({ hint: '', agent: 'unavailable', success: false });
  }
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'NEXLEARN API is healthy' });
});

// Basic error handler
app.use((err, req, res, next) => {
  console.error('ERROR HANDLER:', err.message);
  console.error('ERROR STACK:', err.stack);
  res.status(500).json({ error: 'Internal Server Error', message: err.message });
});

module.exports = app;
