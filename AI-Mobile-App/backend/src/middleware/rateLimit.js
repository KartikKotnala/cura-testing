import rateLimit from 'express-rate-limit';
import { config } from '../config/env.js';
import { HttpStatus } from '../constants/httpStatus.js';

const baseOptions = {
  windowMs: config.rateLimit.windowMs,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res) => {
    res.status(HttpStatus.TOO_MANY_REQUESTS).json({
      error: 'Too many requests, please try again later',
    });
  },
};

export const globalRateLimiter = rateLimit({
  ...baseOptions,
  max: config.rateLimit.globalMax,
});

export const authRateLimiter = rateLimit({
  ...baseOptions,
  max: config.rateLimit.authMax,
  message: { error: 'Too many auth attempts' },
});

export const aiRateLimiter = rateLimit({
  ...baseOptions,
  max: config.rateLimit.aiMax,
});
