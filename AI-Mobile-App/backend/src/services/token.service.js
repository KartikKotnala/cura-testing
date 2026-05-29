import crypto from 'crypto';
import { User } from '../models/User.js';
import { AppError } from '../utils/AppError.js';
import { HttpStatus } from '../constants/httpStatus.js';
import { config } from '../config/env.js';
import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from '../utils/jwt.js';
import { hashRefreshToken, compareRefreshToken } from '../utils/password.js';
import { keysToCamel } from '../utils/normalize.js';

/**
 * Issue access + refresh pair with rotation metadata persisted on user.
 * Refresh tokens are hashed at rest (never store plaintext).
 */
export async function issueTokenPair(user) {
  const jti = crypto.randomUUID();
  const refreshToken = signRefreshToken(user, jti);
  const refreshTokenHash = await hashRefreshToken(refreshToken);

  user.refreshTokenJti = jti;
  user.refreshTokenHash = refreshTokenHash;
  user.refreshTokenExpiresAt = new Date(
    Date.now() + config.jwt.refreshExpiresMs
  );
  await user.save();

  return buildAuthPayload(user, refreshToken);
}

/**
 * Refresh token rotation: validates stored jti + hash, then issues new pair.
 */
export async function rotateRefreshToken(refreshTokenPlain) {
  const payload = verifyRefreshToken(refreshTokenPlain);

  if (payload.type !== 'refresh' || !payload.jti) {
    throw new AppError('Invalid refresh token', HttpStatus.UNAUTHORIZED);
  }

  const user = await User.findById(payload.sub).select(
    '+refreshTokenHash +passwordHash'
  );

  if (!user) {
    throw new AppError('User not found', HttpStatus.UNAUTHORIZED);
  }

  if (user.refreshTokenJti !== payload.jti) {
    throw new AppError('Refresh token revoked', HttpStatus.UNAUTHORIZED);
  }

  if (
    !user.refreshTokenExpiresAt ||
    user.refreshTokenExpiresAt < new Date()
  ) {
    throw new AppError('Refresh token expired', HttpStatus.UNAUTHORIZED);
  }

  const hashValid = await compareRefreshToken(
    refreshTokenPlain,
    user.refreshTokenHash
  );
  if (!hashValid) {
    throw new AppError('Invalid refresh token', HttpStatus.UNAUTHORIZED);
  }

  return issueTokenPair(user);
}

/** Revoke refresh session (logout). Access tokens expire naturally. */
export async function revokeRefreshSession(userId) {
  const user = await User.findById(userId);
  if (!user) return;

  user.refreshTokenJti = undefined;
  user.refreshTokenHash = undefined;
  user.refreshTokenExpiresAt = undefined;
  user.tokenVersion = (user.tokenVersion ?? 0) + 1;
  await user.save();
}

function buildAuthPayload(user, refreshToken) {
  const accessToken = signAccessToken(user);
  return keysToCamel({
    token: accessToken,
    refresh_token: refreshToken,
    user: user.toPublicJSON(),
  });
}
