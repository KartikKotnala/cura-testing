import {
  registerUser,
  loginUser,
  refreshAuth,
  logoutUser,
  serializeUser,
} from '../services/auth.service.js';
import { HttpStatus } from '../constants/httpStatus.js';

export async function register(req, res, next) {
  try {
    const result = await registerUser(req.body);
    res.status(HttpStatus.CREATED).json(result);
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const result = await loginUser(req.body);
    res.status(HttpStatus.OK).json(result);
  } catch (err) {
    next(err);
  }
}

export async function refresh(req, res, next) {
  try {
    const result = await refreshAuth(req.body.refreshToken);
    res.status(HttpStatus.OK).json(result);
  } catch (err) {
    next(err);
  }
}

export async function me(req, res, next) {
  try {
    res.status(HttpStatus.OK).json(serializeUser(req.user));
  } catch (err) {
    next(err);
  }
}

export async function logout(req, res, next) {
  try {
    await logoutUser(req.user._id.toString());
    res.status(HttpStatus.OK).json({ message: 'Logged out' });
  } catch (err) {
    next(err);
  }
}
