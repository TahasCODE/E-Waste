// api/auth/login.js

const { login } = require('../../controllers/authController');

module.exports = async (req, res) => {
  if (req.method === 'POST') {
    return login(req, res);
  }
  return res.status(404).json({ message: 'Not Found' });
};
