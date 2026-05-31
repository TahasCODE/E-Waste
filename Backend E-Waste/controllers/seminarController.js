// backend/controllers/seminarController.js
const Seminar = require('../models/seminars');
const {isAdmin, verifyToken } = require('../middleware/auth');

// Create new seminar
exports.createSeminar = [async (req, res) => {
  try {
    const seminar = await Seminar.create(req.body);
    
    res.status(201).json({ message: 'Seminar created successfully', seminar });
  } catch (err) {
    console.error('Create seminar error:', err);
    res.status(500).json({ message: 'Server error' });
  }
}];

// Get all seminars
exports.getSeminars = async (req, res) => {
  try {
    const seminars = await Seminar.find().sort({ date: 1 });
    res.status(200).json(seminars);
  } catch (err) {
    console.error('Get seminars error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete seminar by ID
exports.deleteSeminar =  async (req, res) => {
    try {
      const seminarId = req.params.id;
      const deletedSeminar = await Seminar.findByIdAndDelete(seminarId);
  
      if (!deletedSeminar) {
        return res.status(404).json({ message: 'Seminar not found' });
      }
  
      res.status(200).json({ message: 'Seminar deleted successfully' });
    } catch (err) {
      console.error('Delete seminar error:', err);
      res.status(500).json({ message: 'Server error' });
    }
};
