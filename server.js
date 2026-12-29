require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const contactRoutes = require('./routes/contacts');
const { errorHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim());

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin) || origin.startsWith('http://localhost:')) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} not allowed by CORS`));
    },
    credentials: true,
  })
);

app.use(express.json({ limit: '1mb' }));

// Health check & API metadata
app.get('/api/health', (_req, res) => {
  const readyStateMap = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };

  res.json({
    success: true,
    service: 'ContactVault REST API',
    status: 'ok',
    database: readyStateMap[mongoose.connection.readyState] || 'unknown',
    dbName: mongoose.connection.name || null,
    timestamp: new Date().toISOString(),
  });
});

app.get('/', (_req, res) => {
  res.json({
    name: 'ContactVault API',
    version: '1.0.0',
    endpoints: {
      health: 'GET /api/health',
      register: 'POST /api/auth/register',
      login: 'POST /api/auth/login',
      demo: 'POST /api/auth/demo',
      me: 'GET /api/auth/me',
      listContacts: 'GET /api/contacts?search=&category=&favorite=&sort=&page=&limit=',
      stats: 'GET /api/contacts/stats',
      exportCsv: 'GET /api/contacts/export/csv',
      seedSamples: 'POST /api/contacts/seed',
      getContact: 'GET /api/contacts/:id',
      createContact: 'POST /api/contacts',
      updateContact: 'PUT /api/contacts/:id',
      toggleFavorite: 'PATCH /api/contacts/:id/favorite',
      deleteContact: 'DELETE /api/contacts/:id',
    },
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/contacts', contactRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

app.use(errorHandler);

async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`ContactVault API running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('\n[Startup Error] Could not connect to MongoDB.');
    console.error(error.message);
    console.error('\nHow to fix:');
    console.error('  1) Start local MongoDB service (mongodb://127.0.0.1:27017), OR');
    console.error('  2) Set MONGO_URI in backend/.env to your free MongoDB Atlas connection string.');
    process.exit(1);
  }
}

startServer();
