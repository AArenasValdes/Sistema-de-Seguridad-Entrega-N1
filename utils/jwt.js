// utils/jwt.js
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret';

// 🔹 genera el token
export function signToken(payload, opts = {}) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '1h', ...opts });
}

// 🔹 verifica el token (opcional pero útil)
export function verifyToken(token) {
  return jwt.verify(token, JWT_SECRET);
}

