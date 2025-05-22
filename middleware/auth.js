const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  // Get token from the Authorization header (Bearer token format)
  const token = req.header('Authorization')?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'Access denied. No token provided.' });
  }

  try {
    // Verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId; // Set the userId on the request object
    next(); // Proceed to the next middleware/controller
  } catch (err) {
    res.status(400).json({ error: 'Invalid token.' });
  }
};
