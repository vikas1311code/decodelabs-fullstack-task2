// ============================================================
//  routes/contact.js
//  RESTful Routes — Resources are Nouns (PDF Slide 10)
//  POST /api/contact/message  — Send a message
//  GET  /api/contact/messages — Get all messages
//  GET  /api/contact/messages/:id — Get single message
// ============================================================

const express = require('express');
const router  = express.Router();
const {
  sendMessage,
  getAllMessages,
  getMessageById
} = require('../controllers/contactController');
const { validateContact } = require('../middleware/validate');

// POST /api/contact/message
// Handle user input from Project 1 contact form
router.post('/message', validateContact, sendMessage);

// GET /api/contact/messages
// Retrieve all submitted messages
router.get('/messages', getAllMessages);

// GET /api/contact/messages/:id
// Retrieve a single message by ID
router.get('/messages/:id', getMessageById);

module.exports = router;
