import express from 'express';
import { login, logout, me } from '../controllers/userController.js';

export const userRouter = express.Router();

userRouter.post('/login', login);
userRouter.post('/logout', logout);
userRouter.get('/me', me);
