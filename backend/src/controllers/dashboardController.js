import { getDashboardForUser } from '../services/dashboard.service.js';
import { AppError } from '../utils/AppError.js';
import { HttpStatus } from '../constants/httpStatus.js';

export async function getDashboard(req, res, next) {
  try {
    const data = await getDashboardForUser(req.user._id);
    if (!data) {
      throw new AppError('User not found', HttpStatus.NOT_FOUND);
    }
    res.status(HttpStatus.OK).json(data);
  } catch (err) {
    next(err);
  }
}
