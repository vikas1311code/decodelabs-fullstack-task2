// ============================================================
//  controllers/contactController.js
//  PROJECT 3 — CRUD Operations (PDF Slide 12 & 13)
//  CREATE = POST = INSERT
//  READ   = GET  = SELECT
//  UPDATE = PUT  = UPDATE
//  DELETE = DELETE = DELETE
//  Parameterized Queries — SQL Injection Protection (PDF Slide 16)
// ============================================================

const db = require('../db/database');

// ============================================================
//  CREATE — POST /api/contacts
//  SQL: INSERT INTO contacts (PDF Slide 13)
// ============================================================
const createContact = (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Parameterized query — NEVER string concatenation! (PDF Slide 16)
    const stmt = db.prepare(`
      INSERT INTO contacts (name, email, message)
      VALUES (?, ?, ?)
    `);

    const result = stmt.run(
      name.trim(),
      email.trim().toLowerCase(),
      message.trim()
    );

    // Read back the inserted record
    const newContact = db.prepare(
      'SELECT * FROM contacts WHERE id = ?'
    ).get(result.lastInsertRowid);

    // 201 Created
    res.status(201).json({
      status  : 201,
      success : true,
      message : 'Message saved to database! Vikas will get back to you soon.',
      data    : newContact
    });

  } catch (err) {
    // SQLite constraint violation
    if (err.code === 'SQLITE_CONSTRAINT') {
      return res.status(400).json({
        status  : 400,
        success : false,
        error   : 'Constraint Violation',
        message : err.message
      });
    }
    res.status(500).json({
      status  : 500,
      success : false,
      error   : 'Internal Server Error',
      message : err.message
    });
  }
};

// ============================================================
//  READ ALL — GET /api/contacts
//  SQL: SELECT * FROM contacts (PDF Slide 13)
// ============================================================
const getAllContacts = (req, res) => {
  try {
    const { status, limit = 50, offset = 0 } = req.query;

    let query  = 'SELECT * FROM contacts';
    let params = [];

    // Optional filter by status
    if (status) {
      query += ' WHERE status = ?';
      params.push(status);
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const contacts = db.prepare(query).all(...params);
    const total    = db.prepare('SELECT COUNT(*) as count FROM contacts').get();

    res.status(200).json({
      status  : 200,
      success : true,
      total   : total.count,
      count   : contacts.length,
      data    : contacts
    });

  } catch (err) {
    res.status(500).json({ status: 500, success: false, error: err.message });
  }
};

// ============================================================
//  READ ONE — GET /api/contacts/:id
//  SQL: SELECT * FROM contacts WHERE id = ? (PDF Slide 13)
// ============================================================
const getContactById = (req, res) => {
  try {
    const contact = db.prepare(
      'SELECT * FROM contacts WHERE id = ?'
    ).get(req.params.id);

    if (!contact) {
      return res.status(404).json({
        status  : 404,
        success : false,
        error   : 'Not Found',
        message : `Contact with id ${req.params.id} not found.`
      });
    }

    res.status(200).json({ status: 200, success: true, data: contact });

  } catch (err) {
    res.status(500).json({ status: 500, success: false, error: err.message });
  }
};

// ============================================================
//  UPDATE — PUT /api/contacts/:id
//  SQL: UPDATE contacts SET ... WHERE id = ? (PDF Slide 13)
// ============================================================
const updateContact = (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['received', 'read', 'replied'];

    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({
        status  : 400,
        success : false,
        error   : 'Bad Request',
        message : `status must be one of: ${validStatuses.join(', ')}`
      });
    }

    // Check exists first
    const existing = db.prepare(
      'SELECT id FROM contacts WHERE id = ?'
    ).get(req.params.id);

    if (!existing) {
      return res.status(404).json({
        status  : 404,
        success : false,
        error   : 'Not Found',
        message : `Contact with id ${req.params.id} not found.`
      });
    }

    // Parameterized UPDATE
    db.prepare(`
      UPDATE contacts
      SET status = ?, updated_at = datetime('now')
      WHERE id = ?
    `).run(status, req.params.id);

    const updated = db.prepare(
      'SELECT * FROM contacts WHERE id = ?'
    ).get(req.params.id);

    res.status(200).json({
      status  : 200,
      success : true,
      message : 'Contact updated successfully.',
      data    : updated
    });

  } catch (err) {
    res.status(500).json({ status: 500, success: false, error: err.message });
  }
};

// ============================================================
//  DELETE — DELETE /api/contacts/:id
//  SQL: DELETE FROM contacts WHERE id = ? (PDF Slide 13)
// ============================================================
const deleteContact = (req, res) => {
  try {
    const existing = db.prepare(
      'SELECT id FROM contacts WHERE id = ?'
    ).get(req.params.id);

    if (!existing) {
      return res.status(404).json({
        status  : 404,
        success : false,
        error   : 'Not Found',
        message : `Contact with id ${req.params.id} not found.`
      });
    }

    db.prepare('DELETE FROM contacts WHERE id = ?').run(req.params.id);

    // 204 No Content — successful delete
    res.status(204).send();

  } catch (err) {
    res.status(500).json({ status: 500, success: false, error: err.message });
  }
};

module.exports = {
  createContact,
  getAllContacts,
  getContactById,
  updateContact,
  deleteContact
};