const User = require('./models/User');
const jwt = require('jsonwebtoken');

const SECRET_KEY = 'secretkey'

exports.authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(' ')[1]

    // if (!token) {
    //     console.log('No token provided');
    //     return res.sendStatus(401);
    // }

    if (token == null) return res.sendStatus(401);
        jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) return res.sendStatus(403); 
        req.user = user; 
        next(); 
    });
};

exports.checkAdmin = async (req, res, next) => {
  try {
    if (!req.user || !req.user.userId) {
      return res.status(401).json({ error: 'Unauthorized: No user info in token' });
    }

    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    if (user.userType !== 'admin') {
      return res.status(403).json({ error: 'Access denied: Not an admin' });
    }

    next();
  } catch (err) {
    console.error('checkAdmin error:', err);
    res.status(500).json({ error: 'Server error in checkAdmin', details: err.message });
  }
};

exports.checkCustomer = async (req, res, next) => {
  try {
    if (!req.user || !req.user.userId) {
      return res.status(401).json({ error: 'Unauthorized: No user info in token' });
    }

    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    if (user.userType !== 'customer') {
      return res.status(403).json({ error: 'Access denied: Not a customer' });
    }

    next();
  } catch (err) {
    console.error('checkCustomer error:', err);
    res.status(500).json({ error: 'Server error in checkCustomer', details: err.message });
  }
};
