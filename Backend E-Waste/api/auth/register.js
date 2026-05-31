// api/auth/register.js

const { register } = require('../../controllers/authController');

module.exports = async (req, res) => {
  if (req.method === 'POST') {
    return register(req, res);
  }
  return res.status(404).json({ message: 'Not Found' });
};
