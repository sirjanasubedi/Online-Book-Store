
require('dotenv').config();
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET_KEY;

const verifyAdminToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  console.log('🔐 [verifyAdminToken] Authorization Header:', authHeader ? 'Present' : 'Missing');

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    console.log('❌ [verifyAdminToken] No valid Bearer token found');
    return res.status(401).json({ message: 'Access Denied. No token provided' });
  }

  const token = authHeader.split(' ')[1];
  console.log('🔐 [verifyAdminToken] Extracted Token:', token ? 'Valid' : 'Empty');

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      console.log('❌ [verifyAdminToken] JWT verify failed:', err.message);
      return res.status(403).json({ message: 'Invalid credentials' });
    }

    console.log('✅ [verifyAdminToken] Token Decoded, Role:', user.role);

    if (user.role !== 'admin') {
      console.log('❌ [verifyAdminToken] Not admin:', user.role);
      return res.status(403).json({ message: 'Access denied. Admins only.' });
    }

    console.log('✅ [verifyAdminToken] Admin verified');
    req.user = user;
    next();
  });
};

module.exports = verifyAdminToken;


    