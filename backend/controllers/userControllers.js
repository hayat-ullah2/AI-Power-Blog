import jwt from 'jsonwebtoken';
import User from '../models/userModels.js';
import Blog from '../models/blogModels.js';
import Comment from '../models/commentModels.js';

// Hash password helper (simple version - in production use bcrypt)
const hashPassword = (password) => {
    // For production, use bcrypt.hash(password, 10)
    return password; // Temporary - you should install bcrypt
};

const comparePassword = (password, hashedPassword) => {
    // For production, use bcrypt.compare(password, hashedPassword)
    return password === hashedPassword; // Temporary
};

// User Registration
export const userRegister = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Validation
        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        if (password.length < 6) {
            return res.status(400).json({ success: false, message: "Password must be at least 6 characters" });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ success: false, message: "Email already registered" });
        }

        // Hash password (in production use bcrypt)
        const hashedPassword = hashPassword(password);

        // Create new user
        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            role: 'user'
        });

        await newUser.save();

        // Generate JWT
        const token = jwt.sign(
            { userId: newUser._id, email: newUser.email, role: newUser.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            token,
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                role: newUser.role
            }
        });

    } catch (error) {
        console.error("User registration error:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};

// User Login
export const userLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validation
        if (!email || !password) {
            return res.status(400).json({ success: false, message: "Email and password are required" });
        }

        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ success: false, message: "Invalid credentials" });
        }

        // Check if user is active
        if (!user.isActive) {
            return res.status(403).json({ success: false, message: "Account is deactivated" });
        }

        // Compare password
        const isPasswordValid = comparePassword(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ success: false, message: "Invalid credentials" });
        }

        // Generate JWT
        const token = jwt.sign(
            { userId: user._id, email: user.email, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("User login error:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};

// Get User Profile
export const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.userId).select('-password');
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        res.status(200).json({ success: true, user });
    } catch (error) {
        console.error("Get profile error:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};

// Get User Dashboard Data
export const getUserDashboard = async (req, res) => {
    try {
        const userId = req.user.userId;

        // Get user's comments
        const userComments = await Comment.find({ name: req.user.email })
            .populate('blog')
            .sort({ createdAt: -1 })
            .limit(10);

        // Get total published blogs
        const totalBlogs = await Blog.countDocuments({ isPublished: true });

        // Get user's total comments
        const totalComments = await Comment.countDocuments({ name: req.user.email });

        // Get recent published blogs
        const recentBlogs = await Blog.find({ isPublished: true })
            .sort({ createdAt: -1 })
            .limit(5);

        const dashboardData = {
            totalBlogs,
            totalComments,
            recentBlogs,
            userComments
        };

        res.status(200).json({ success: true, dashboardData });
    } catch (error) {
        console.error("Get user dashboard error:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};

// Get User's Comments
export const getUserComments = async (req, res) => {
    try {
        const comments = await Comment.find({ name: req.user.email })
            .populate('blog')
            .sort({ createdAt: -1 });

        res.status(200).json({ success: true, comments });
    } catch (error) {
        console.error("Get user comments error:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};
