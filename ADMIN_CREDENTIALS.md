# Admin Login Credentials

## 🔐 Admin Access

### Login URL
```
http://localhost:5173/admin
```

### Admin Credentials
```
Email: admin@example.com
Password: admin123
```

## 📝 How to Login as Admin

1. **Start the servers** (if not already running):
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm run dev
   
   # Terminal 2 - Frontend
   cd frontend
   npm run dev
   ```

2. **Open your browser** and go to:
   ```
   http://localhost:5173/admin
   ```

3. **Enter the admin credentials**:
   - Email: `admin@example.com`
   - Password: `admin123`

4. **Click "Login"** button

5. **You will be redirected to**: `http://localhost:5173/admin` (Admin Dashboard)

## 🎯 What You Can Do as Admin

Once logged in, you'll have access to:

- **Dashboard** - View statistics (blogs, comments, drafts, users)
- **Add Blog** - Create new blog posts
- **Blog List** - View and manage all blogs
- **Comments** - Approve or delete comments
- **Users** - View and manage registered users (NEW)

## 🔄 Change Admin Credentials

To change the admin credentials, update these files:

### Backend: `backend/.env`
```env
ADMIN_Email=your_new_email@example.com
ADMIN_Password=your_new_password
```

### Frontend: `frontend/.env`
```env
VITE_ADMIN_EMAIL=your_new_email@example.com
```

⚠️ **Important**: After changing credentials, restart both servers!

## 🧪 Test User vs Admin

### Create a Test User
1. Go to: `http://localhost:5173/user/register`
2. Register with:
   - Name: `Test User`
   - Email: `user@test.com`
   - Password: `123456`
3. You'll be redirected to User Dashboard

### Compare Access
- **User Dashboard**: Limited to viewing blogs and managing own comments
- **Admin Dashboard**: Full access to all features and user management

## 🔒 Security Notes

1. **Change default credentials** before deploying to production
2. Use strong passwords (minimum 12 characters)
3. Consider adding two-factor authentication
4. Never commit `.env` files to version control
5. Use environment-specific credentials

## 📞 Troubleshooting

### Can't Login?
- ✅ Check backend server is running on port 3000
- ✅ Check frontend server is running on port 5173
- ✅ Verify credentials match exactly (case-sensitive)
- ✅ Check browser console for errors
- ✅ Clear browser cache and try again

### Wrong Redirect?
- ✅ Check `VITE_BASE_URL` in frontend/.env
- ✅ Verify it matches backend port (3000)
- ✅ Restart frontend server after .env changes

### "Invalid Credentials" Error?
- ✅ Double-check email and password
- ✅ Verify `.env` file has correct values
- ✅ Restart backend server after .env changes

---

**Current Configuration**:
- Backend Port: `3000`
- Frontend Port: `5173`
- Admin Email: `admin@example.com`
- Admin Password: `admin123`

**Last Updated**: October 28, 2025
