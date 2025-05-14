const jwt = require('jsonwebtoken');
const secret = process.env.TOKEN_SECRET;
const jsend = require('jsend');

// Middleware function to determine if the API endpoint request is from an authenticated user
function isAuth(req, res, next) {
	const authHeader = req.headers.authorization;

	if (!authHeader || !authHeader.startsWith('Bearer ')) {
		return res.status(401).jsend.error({ message: 'No token provided' });
	}

	const token = authHeader.split(' ')[1];

	try {
		const decoded = jwt.verify(token, secret);
		req.user = decoded; // Attach user info to request
		next();
	} catch (err) {
		return res.status(401).jsend.error({ message: 'Invalid or expired token' });
	}
}

function isAdmin(req, res, next) {
    if (req.user && req.user.role === 'Admin') {
      return next();
    }
    return res.status(403).jsend.error({ message: 'Admins only' });
  }

module.exports = {isAuth, isAdmin};