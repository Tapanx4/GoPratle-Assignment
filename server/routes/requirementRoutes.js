const express = require('express');
const router = express.Router();
const { createRequirement } = require('../controllers/requirementController');

// Route: /api/requirements
router.post('/', createRequirement);

module.exports = router;