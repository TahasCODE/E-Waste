const express = require('express');
const { getUsers } = require('../controllers/userController');

const router = express.Router();

// Example route: GET /api/users
router.get('/users', getUsers);

module.exports = router;
