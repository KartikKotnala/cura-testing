import { User } from '../models/User.js';
import { AppError } from '../utils/AppError.js';
import { HttpStatus } from '../constants/httpStatus.js';
import { verifyAccessToken } from '../utils/jwt.js';

/**
 * Validates Bearer access JWT and attaches req.user.
 */
export async function authMiddleware(req, _res, next) {
  try {
    const header = req.headers.authorization;
    if (!header?.startsWith('Bearer ')) {
      throw new AppError('Authentication required', HttpStatus.UNAUTHORIZED);
    }

    const token = header.slice(7);
    const payload = verifyAccessToken(token);

    if (payload.type !== 'access') {
      throw new AppError('Invalid token type', HttpStatus.UNAUTHORIZED);
    }

    const user = await User.findById(payload.sub);
    if (!user) {
      throw new AppError('User not found', HttpStatus.UNAUTHORIZED);
    }

    if ((payload.ver ?? 0) !== (user.tokenVersion ?? 0)) {
      throw new AppError('Session revoked', HttpStatus.UNAUTHORIZED);
    }

    req.user = user;
    req.auth = payload;
    next();
  } catch (err) {
    next(err);
  }
}
