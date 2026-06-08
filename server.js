// ============================================================
//  VIKAS PANDEY — Project 2: Backend API
//  DecodeLabs Industrial Training Kit | Batch 2026
//  server.js — The Nervous System Entry Point
// ============================================================

const express    = require('express');
const cors       = require('cors');
const morgan     = require('morgan');
const rateLimit  = require('express-rate-limit');

const contactRoutes = require('./routes/contact');
const portfolioRoutes = require('./routes/portfolio');
const errorHandler  = require('./middleware/errorHandler');
const logger        = require('./middleware/logger');

const app  = express();
const PORT = process.env.PORT || 3000;

// ============================================================
//  MIDDLEWARE — The Blood-Brain Barrier (PDF Slide 11)
//  "Never Trust the Client" — validate everything
// ============================================================

// CORS — allow frontend (Project 1) to talk to this API
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type']
}));

// Parse JSON body (The Neurotransmitter — PDF Slide 12)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// HTTP request logger (custom middleware)
app.use(logger);
app.use(morgan('dev'));

// ============================================================
//  RATE LIMITING — Circuit Breaker (PDF Slide 15)
//  Isolating failure. Protecting the system.
// ============================================================
const limiter = rateLimit({
  windowMs : 15 * 60 * 1000, // 15 minutes
  max      : 100,             // max 100 requests per window
  message  : {
    status  : 429,
    error   : 'Too Many Requests',
    message : 'Slow down! You have exceeded the rate limit.'
  }
});
app.use(limiter);

// ============================================================
//  ROUTES — RESTful Naming (PDF Slide 10)
//  Resources are Nouns. Methods are Verbs.
// ============================================================
app.use('/api/contact',   contactRoutes);
app.use('/api/portfolio', portfolioRoutes);

// ============================================================
//  ROOT — Health Check
// ============================================================
app.get('/', (req, res) => {
  res.status(200).json({
    status  : 'online',
    message : 'Vikas Pandey Portfolio API — Running 🚀',
    version : '1.0.0',
    author  : 'Vikas Pandey',
    docs    : 'GET /api/portfolio/info | POST /api/contact/message',
    uptime  : process.uptime().toFixed(2) + 's'
  });
});

// 404 handler — "Not Found" (PDF Slide 14)
app.use((req, res) => {
  res.status(404).json({
    status  : 404,
    error   : 'Not Found',
    message : `Route ${req.method} ${req.originalUrl} does not exist.`
  });
});

// Global error handler (PDF Slide 15 — Error Handling Protocol)
app.use(errorHandler);

// ============================================================
//  START SERVER
// ============================================================
app.listen(PORT, () => {
  console.log('');
  console.log('╔══════════════════════════════════════════╗');
  console.log('║   VIKAS PANDEY — Portfolio API Server    ║');
  console.log('║   DecodeLabs | Project 2 | Batch 2026    ║');
  console.log(`║   Running on → http://localhost:${PORT}     ║`);
  console.log('╚══════════════════════════════════════════╝');
  console.log('');
});

module.exports = app;
