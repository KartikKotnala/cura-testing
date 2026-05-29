import { AppError } from '../utils/AppError.js';
import { HttpStatus } from '../constants/httpStatus.js';
import { serializeUser } from '../services/auth.service.js';

export async function getProfile(req, res, next) {
  try {
    if (req.params.id !== req.user._id.toString()) {
      throw new AppError('Forbidden', HttpStatus.FORBIDDEN);
    }
    res.status(HttpStatus.OK).json(serializeUser(req.user));
  } catch (err) {
    next(err);
  }
}
