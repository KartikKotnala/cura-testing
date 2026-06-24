import { User } from '../models/User.js';
import { AppError } from '../utils/AppError.js';
import { HttpStatus } from '../constants/httpStatus.js';
import { hashPassword, comparePassword } from '../utils/password.js';
import {
  issueTokenPair,
  rotateRefreshToken,
  revokeRefreshSession,
} from './token.service.js';
import { keysToCamel } from '../utils/normalize.js';
import { bootstrapUserData } from './userBootstrap.service.js';

export async function registerUser(payload) {
  const existing = await User.findOne({ email: payload.email });
  if (existing) {
    throw new AppError('Email already registered', HttpStatus.CONFLICT);
  }

  const passwordHash = await hashPassword(payload.password);
  const user = await User.create({
    name: payload.name,
    email: payload.email,
    passwordHash,
    role: payload.role ?? 'patient',
    healthScore: 87,
    plan: 'pro',
  });

  await bootstrapUserData(user._id);

  return issueTokenPair(user);
}

export async function loginUser(payload) {
  const user = await User.findOne({ email: payload.email }).select(
    '+passwordHash'
  );

  if (!user) {
    throw new AppError('Invalid email or password', HttpStatus.UNAUTHORIZED);
  }

  const valid = await comparePassword(payload.password, user.passwordHash);
  if (!valid) {
    throw new AppError('Invalid email or password', HttpStatus.UNAUTHORIZED);
  }

  if (user.role !== payload.role) {
    throw new AppError(
      `Account is registered as ${user.role}`,
      HttpStatus.FORBIDDEN
    );
  }

  return issueTokenPair(user);
}

export async function refreshAuth(refreshToken) {
  return rotateRefreshToken(refreshToken);
}

export async function logoutUser(userId) {
  await revokeRefreshSession(userId);
}

export function serializeUser(user) {
  return keysToCamel(user.toPublicJSON());
}
