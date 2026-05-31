const express = require('express');
const router = express.Router();
const { riderSignup, riderLogin, logoutRider, getRiders } = require('../controllers/riderController');

router.post('/signup', riderSignup);
router.post('/login', riderLogin);
router.get('/riders',getRiders)
// routes/riderRoutes.js
router.post('/logout', logoutRider);

module.exports = router;
