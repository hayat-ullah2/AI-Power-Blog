import express from 'express';
import { adminLogin, approveCommentById, deleteCommentById, getAllBlogsAdmin, getAllComments, getDashboard, getAllUsers, toggleUserStatus } from '../controllers/adminControllers.js';
import auth from '../middlewares/auth.js';


const adminRouter = express.Router();

adminRouter.post('/login', adminLogin);
adminRouter.get('/comments', auth, getAllComments);
adminRouter.get('/blogs', auth, getAllBlogsAdmin);
adminRouter.post('/delete-comment', auth, deleteCommentById);
adminRouter.post('/approve-comment', auth, approveCommentById);
adminRouter.get('/dashboard', auth, getDashboard);
adminRouter.get('/users', auth, getAllUsers);
adminRouter.post('/toggle-user-status', auth, toggleUserStatus);

export default adminRouter;

