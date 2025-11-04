import jwt from 'jsonwebtoken';
import Blog from '../models/blogModels.js';
import Comment from '../models/commentModels.js';
import User from '../models/userModels.js';

export const adminLogin = (req, res) => {
    try {
        const { email, password } = req.body;

        // Correct comparison logic
        if (email !== process.env.ADMIN_Email || password !== process.env.ADMIN_Password) {
            return res.status(401).json({ success: false, message: "Invalid admin credentials" });
        }

        // Generate JWT with role
        const token = jwt.sign({ email, role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '7d' });
        return res.status(200).json({ 
            success: true, 
            message: "Admin logged in successfully", 
            token,
            user: {
                email: email,
                role: 'admin',
                name: 'Admin'
            }
        });

    } catch (error) {
        console.error("Admin login error:", error);
        return res.status(500).json({ success: false, message: "Internal server error" });
    }
};

export const getAllBlogsAdmin = async (req, res) => {
    try {
        const blogs = await Blog.find({}).sort({ createdAt: -1 })
        res.json({ success: true, blogs })
    } catch (error) {
        res.json({ success: false, message: error })
    }
}

export const getAllComments = async (req, res) => {
    try {
        const comments = await Comment.find({}).populate('blog').sort({ createdAt: -1 });
        res.json({ success: true, comments })
    } catch (error) {
        console.error('Get all comments error:', error);
        res.json({ success: false, message: error.message })
    }
}

export const getDashboard = async (req, res) => {
    try {
        const recentBlogs = await Blog.find().sort({ createdAt: -1 }).limit(5)
        const blogs = await Blog.countDocuments()
        const comments = await Comment.countDocuments();
        const drafts = await Blog.countDocuments({ isPublished: false });
        const users = await User.countDocuments({ role: 'user' });
        const totalUsers = await User.countDocuments();

        const dashboardData = {
            recentBlogs, blogs, comments, drafts, users, totalUsers
        }

        res.json({ success: true, dashboardData })
    } catch (error) {
        res.json({ success: false, message: error })
    }
}

export const deleteCommentById = async (req, res) => {
    try {
        const { id } = req.body;
        await Comment.findByIdAndDelete(id);
        res.json({ success: true, message: "Comment deleted successfully" });
    } catch (error) {
        res.json({ success: false, message: error })
    }
}

export const approveCommentById = async (req, res) => {
    try {
        const { id } = req.body;
        await Comment.findByIdAndUpdate(id, { isApproved: true })
        res.json({ success: true, message: "Comment approved successfully" });
    } catch (error) {
        res.json({ success: false, message: error })
    }
}

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({}).select('-password').sort({ createdAt: -1 });
        res.json({ success: true, users });
    } catch (error) {
        res.json({ success: false, message: error });
    }
}

export const toggleUserStatus = async (req, res) => {
    try {
        const { userId } = req.body;
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }
        user.isActive = !user.isActive;
        await user.save();
        res.json({ success: true, message: `User ${user.isActive ? 'activated' : 'deactivated'} successfully` });
    } catch (error) {
        res.json({ success: false, message: error });
    }
}