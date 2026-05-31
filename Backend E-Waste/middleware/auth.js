const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1]; // Extract token from Authorization header
  
    if (!token) {
      return res.status(403).json({ message: 'Token is required' });
    }
  
    try {
      const decoded = jwt.verify(token, JWT_SECRET); // Same secret key used here
      req.user = decoded; // Attach user data to request
      next(); // Proceed to next middleware/route
    } catch (err) {
      return res.status(401).json({ message: 'Invalid token' });
    }
  };

  const isAdmin = (req, res, next) => {
    if (req.user?.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied. Admins only.' });
    }
    next(); // Continue if the user is an admin
  };
  

module.exports = {  verifyToken, isAdmin };  