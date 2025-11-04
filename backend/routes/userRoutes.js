import express from 'express';
import { userRegister, userLogin, getUserProfile, getUserDashboard, getUserComments } from '../controllers/userControllers.js';
import auth from '../middlewares/auth.js';

const userRouter = express.Router();

// Public routes
userRouter.post('/register', userRegister);
userRouter.post('/login', userLogin);

// Protected routes (require authentication)
userRouter.get('/profile', auth, getUserProfile);
userRouter.get('/dashboard', auth, getUserDashboard);
userRouter.get('/comments', auth, getUserComments);

export default userRouter;
