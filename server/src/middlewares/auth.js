const jwt = require('jsonwebtoken');
const createError = require('http-errors');
const User = require('../models/User');

function getTokenFrom(req) {
  const authHeader = req.headers.authorization || '';
  if (authHeader.startsWith('Bearer ')) return authHeader.substring(7);
  if (req.cookies && req.cookies.token) return req.cookies.token;
  return null;
}

async function authenticate(req, res, next) {
  try {
    const token = getTokenFrom(req);
    if (!token) throw createError(401, 'Authentication required');
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'dev-secret');
    const user = await User.findById(payload.sub).lean();
    if (!user) throw createError(401, 'Invalid token');
    req.user = user;
    next();
  } catch (err) {
    next(createError(401, 'Unauthorized'));
  }
}

function authorize(roles = []) {
  const allowed = Array.isArray(roles) ? roles : [roles];
  return (req, res, next) => {
    if (!req.user) return next(createError(401, 'Unauthorized'));
    if (allowed.length && !allowed.includes(req.user.role)) {
      return next(createError(403, 'Forbidden'));
    }
    next();
  };
}

module.exports = { authenticate, authorize };


