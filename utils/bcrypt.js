// utils/bcrypt.js
import bcrypt from 'bcrypt';

const SALT_ROUNDS = 10;

// ❌ NO async, NO bcrypt.hash (que devuelve Promise)
export function hashPassword(plain) {
  return bcrypt.hashSync(plain, SALT_ROUNDS); // STRING
}

export function comparePassword(plain, hash) {
  return bcrypt.compareSync(plain, hash); // BOOLEAN
}
