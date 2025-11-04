import express from 'express';

import upload from '../middlewares/multer.js';
import auth from '../middlewares/auth.js';
import { addBlog, addComment, deleteBlogById, getAllBlogs, getBlogById, getBlogComments, togglePublish, generateBlogContent } from '../controllers/blogControllers.js';


const blogRouter = express.Router();

blogRouter.post("/add", upload.single('image'), auth, addBlog)
blogRouter.get('/all', getAllBlogs);
blogRouter.get('/:blogId', getBlogById)
blogRouter.post('/delete', auth, deleteBlogById);
blogRouter.post('/toggle-publish', auth, togglePublish);
blogRouter.post('/add-comment', addComment);
blogRouter.post('/comments', getBlogComments)
blogRouter.post('/generate-content', auth, generateBlogContent)


export default blogRouter