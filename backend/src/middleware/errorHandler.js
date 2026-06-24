import mongoose from 'mongoose';
import { AppError } from '../utils/AppError.js';
import { HttpStatus } from '../constants/httpStatus.js';
import { log } from '../utils/logger.js';
import { config } from '../config/env.js';

export function errorHandler(err, req, res, _next) {
  let status = err.status ?? HttpStatus.INTERNAL;
  let message = err.message ?? 'Internal server error';

  if (err instanceof mongoose.Error.ValidationError) {
    status = HttpStatus.BAD_REQUEST;
    message = Object.values(err.errors)
      .map((e) => e.message)
      .join(', ');
  }

  if (err.code === 11000) {
    status = HttpStatus.CONFLICT;
    message = 'Resource already exists';
  }

  if (status >= HttpStatus.INTERNAL) {
    log('error', message, {
      requestId: req.requestId,
      stack: config.isProduction ? undefined : err.stack,
    });
    if (config.isProduction) {
      message = 'Internal server error';
    }
  }

  res.status(status).json({
    error: message,
    requestId: req.requestId,
  });
}
