import bcrypt from 'bcryptjs';

const PASSWORD_ROUNDS = 12;
const REFRESH_ROUNDS = 10;

export async function hashPassword(plain) {
  return bcrypt.hash(plain, PASSWORD_ROUNDS);
}

export async function comparePassword(plain, hash) {
  if (!hash) return false;
  return bcrypt.compare(plain, hash);
}

/** Hash refresh JWT for storage (separate cost from password). */
export async function hashRefreshToken(token) {
  return bcrypt.hash(token, REFRESH_ROUNDS);
}

export async function compareRefreshToken(plain, hash) {
  if (!hash) return false;
  return bcrypt.compare(plain, hash);
}
