import jwt from 'jsonwebtoken';
import { config } from '../config/env.js';
import { AppError } from './AppError.js';
import { HttpStatus } from '../constants/httpStatus.js';

export function signAccessToken(user) {
  return jwt.sign(
    {
      sub: user._id.toString(),
      email: user.email,
      role: user.role,
      type: 'access',
      ver: user.tokenVersion ?? 0,
    },
    config.jwt.accessSecret,
    { expiresIn: config.jwt.accessExpiresIn }
  );
}

export function signRefreshToken(user, jti) {
  return jwt.sign(
    {
      sub: user._id.toString(),
      type: 'refresh',
      jti,
    },
    config.jwt.refreshSecret,
    { expiresIn: config.jwt.refreshExpiresIn }
  );
}

export function verifyAccessToken(token) {
  try {
    return jwt.verify(token, config.jwt.accessSecret);
  } catch (err) {
    throw mapJwtError(err);
  }
}

export function verifyRefreshToken(token) {
  try {
    return jwt.verify(token, config.jwt.refreshSecret);
  } catch (err) {
    throw mapJwtError(err);
  }
}

function mapJwtError(err) {
  if (err.name === 'TokenExpiredError') {
    return new AppError('Token expired', HttpStatus.UNAUTHORIZED);
  }
  if (err.name === 'JsonWebTokenError') {
    return new AppError('Invalid token', HttpStatus.UNAUTHORIZED);
  }
  return new AppError('Authentication failed', HttpStatus.UNAUTHORIZED);
}
