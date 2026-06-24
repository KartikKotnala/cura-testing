import { AppError } from '../utils/AppError.js';
import { HttpStatus } from '../constants/httpStatus.js';

export function notFoundHandler(req, _res, next) {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, HttpStatus.NOT_FOUND));
}
