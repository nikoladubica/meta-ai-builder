const express = require('express');
const cors = require('cors');
const pool = require('./config/db');
require('dotenv').config();

const aiRoutes = require('./routes/ai');
const exportRoutes = require('./routes/export');

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/ai', aiRoutes);
app.use('/api/export', exportRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Ensure global user exists (ID: 1)
const initDB = async () => {
  try {
    await pool.query('INSERT IGNORE INTO users (id, stack_auth_id, email) VALUES (1, "global_user", "admin@localhost")');
    console.log('Database initialized: Global user ready.');
  } catch (error) {
    console.error('Database initialization failed:', error);
  }
};
initDB();

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
