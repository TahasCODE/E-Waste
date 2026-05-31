const express = require('express');
const router = express.Router();
const seminarController = require('../controllers/seminarController');
const { deleteSeminar } = seminarController;
const { verifyToken, isAdmin } = require('../middleware/auth');

// DELETE /api/seminars/:id


module.exports = router;
