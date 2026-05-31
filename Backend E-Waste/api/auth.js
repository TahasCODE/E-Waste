const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');
// api/auth.js
const { getUsers } = require('../controllers/userController');
console.log('Imported getUsers function:', getUsers);  // Add this line for debugging

// Routes
router.post('/register', register);

router.post('/login', login);

router.get('/users' , getUsers);

module.exports = router;
