import jwt from 'jsonwebtoken';

// Basic authentication middleware
const auth = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ success: false, message: 'Missing or invalid token format' });
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // Attach user info to request
        next();
    } catch (err) {
        return res.status(401).json({ success: false, message: 'Invalid token' });
    }
};

// Admin-only middleware
export const adminAuth = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ success: false, message: 'Missing or invalid token format' });
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // Check if user has admin role or is the admin email
        if (decoded.role === 'admin' || decoded.email === process.env.ADMIN_Email) {
            req.user = decoded;
            next();
        } else {
            return res.status(403).json({ success: false, message: 'Access denied. Admin only.' });
        }
    } catch (err) {
        return res.status(401).json({ success: false, message: 'Invalid token' });
    }
};

// User-only middleware
export const userAuth = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ success: false, message: 'Missing or invalid token format' });
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // Check if user has user role
        if (decoded.role === 'user') {
            req.user = decoded;
            next();
        } else {
            return res.status(403).json({ success: false, message: 'Access denied. User only.' });
        }
    } catch (err) {
        return res.status(401).json({ success: false, message: 'Invalid token' });
    }
};

export default auth;