// ============================================================
//  routes/portfolio.js
//  RESTful Routes — Portfolio Data Endpoints
//  GET /api/portfolio/info     — Get developer info
//  GET /api/portfolio/projects — Get all projects
//  GET /api/portfolio/skills   — Get skills list
// ============================================================

const express = require('express');
const router  = express.Router();
const {
  getInfo,
  getProjects,
  getSkills
} = require('../controllers/portfolioController');

// GET /api/portfolio/info
router.get('/info', getInfo);

// GET /api/portfolio/projects
router.get('/projects', getProjects);

// GET /api/portfolio/skills
router.get('/skills', getSkills);

module.exports = router;
