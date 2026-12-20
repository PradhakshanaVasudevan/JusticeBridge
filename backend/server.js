/**
 * server.js — Express Application Entry Point
 * Smart Bilingual Legal Assistant API
 */

require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const connectDB = require('./config/db');

// ── Route imports ────────────────────────────────────────────────────────────
const authRoutes     = require('./routes/auth');
const legalRoutes    = require('./routes/legal');
const caseRoutes     = require('./routes/cases');
const documentRoutes = require('./routes/documents');

// ── Connect to MongoDB ───────────────────────────────────────────────────────
connectDB();

const app = express();
const frontendPath = path.join(__dirname, '../frontend/dist');

app.use('/jb', express.static(frontendPath));

app.get('/jb/*', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

// ── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({
  origin: function (origin, callback) {
    const allowedOrigins = [
      'http://localhost:5173',
      'http://localhost:3000',
      'http://localhost:5001',
      'https://kawaki-c.github.io',
      'https://pradhakshanavasudevan.github.io'
    ];
    if (process.env.CLIENT_URL) allowedOrigins.push(process.env.CLIENT_URL);
    
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// ── Health check ─────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Legal Assistant API is running' });
});

// ── API Routes ───────────────────────────────────────────────────────────────
app.use('/api/auth',      authRoutes);
app.use('/api/legal',     legalRoutes);
app.use('/api/cases',     caseRoutes);
app.use('/api/documents', documentRoutes);

// ── 404 Handler ──────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// ── Global Error Handler ─────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('Server Error:', err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

// ── Start Server ─────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Legal Assistant API running on http://localhost:${PORT}`);
  console.log(`📋 Environment: ${process.env.NODE_ENV}`);
});
