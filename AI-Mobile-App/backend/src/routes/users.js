import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { getProfile } from '../controllers/userController.js';

export const userRouter = Router();

userRouter.use(authMiddleware);
userRouter.get('/:id', getProfile);
