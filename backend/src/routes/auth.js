import { Router } from 'express';
import { validate } from '../middleware/validate.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { authRateLimiter } from '../middleware/rateLimit.js';
import {
  registerSchema,
  loginSchema,
  refreshSchema,
} from '../validators/authSchemas.js';
import {
  register,
  login,
  refresh,
  me,
  logout,
} from '../controllers/authController.js';

export const authRouter = Router();

authRouter.use(authRateLimiter);

authRouter.post('/register', validate(registerSchema), register);
authRouter.post('/login', validate(loginSchema), login);
authRouter.post('/refresh', validate(refreshSchema), refresh);
authRouter.get('/me', authMiddleware, me);
authRouter.post('/logout', authMiddleware, logout);
