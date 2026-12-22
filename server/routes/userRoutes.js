import express from 'express';
import {
  signup,
  login,
  logout,
  me,
  getUserById,
} from '../controllers/userController.js';

export const userRouter = express.Router();

userRouter.post('/signup', signup);
userRouter.post('/login', login);
userRouter.post('/logout', logout);
userRouter.get('/me', me);
userRouter.get('/:id', getUserById);
