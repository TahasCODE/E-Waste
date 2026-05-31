// backend/api/seminar.js
const express = require('express');
const router = express.Router();
const { createSeminar, getSeminars } = require('../controllers/seminarController');
const { verifyToken, isAdmin } = require('../middleware/auth');
const Seminar = require('../models/seminars'); // Assuming you have a Seminar model

// POST /api/seminars - Create a seminar
router.post('/', createSeminar);
// DELETE /api/seminars/:id
router.delete('/:id', async (req, res) => {
    try {
      console.log('Seminar delete request received for ID:', req.params.id);
      const seminar = await Seminar.findById(req.params.id);
  
      if (!seminar) {
        console.log('Seminar not found');
        return res.status(404).json({ message: 'Seminar not found' });
      }
  
      await seminar.deleteOne(); // ✅ Better alternative to .remove()
      console.log('Seminar deleted successfully');
      res.status(200).json({ message: 'Seminar deleted successfully' });
  
    } catch (error) {
      console.error('Error deleting seminar:', error); // 👈 this will show actual error
      res.status(500).json({ message: 'Failed to delete seminar' });
    }
  });
  
// GET /api/seminars - Get all seminars
router.get('/', getSeminars);

module.exports = router;
