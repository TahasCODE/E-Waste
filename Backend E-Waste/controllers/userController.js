
const user = require('../models/user'); // Assuming you have a User model defined
  
  // Controller function
  exports.getUsers = async (req, res) => {
    try {
       const users = await user.find({}, '-password');
       res.status(200).json(users);
     } catch (err) {
       console.error('Get users error:', err);
       res.status(500).json({ message: 'Server error' });
     }
  };
  
  