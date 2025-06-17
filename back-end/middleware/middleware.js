require('dotenv').config();
const jwt = require('jsonwebtoken');
const secret = process.env.TOKEN_SECRET;


function isAuth(req, res, next) {
	const authHeader = req.headers.authorization;

	if (!authHeader || !authHeader.startsWith('Bearer ')) {
		return res.status(401).json({ error: 'No token provided' });
	}

	try {
		const token = authHeader.split(' ')[1];
		const decoded = jwt.verify(token, secret);
		req.user = decoded;
		next();
	} catch (err) {
		return res.status(401).json({ error: 'Invalid or expired token' });
	}
}

function isAdmin(req, res, next) {
  if (!req.user || !req.user.role) {
    return res.status(401).json({ message: 'Unauthorized: No user or role info found.' });
  }

  if (req.user.role !== 'Admin') {
    return res.status(403).json({ message: 'Only Admins are allowed.' });
  }

  next();
}

module.exports = {isAuth, isAdmin};