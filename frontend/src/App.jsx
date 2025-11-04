import React from 'react'
import { Route, Routes, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Blog from './pages/Blog'
import Layout from './pages/admin/Layout'
import Dashboard from './pages/admin/Dashboard'
import AddBlog from './pages/admin/AddBlog'
import ListBlog from './pages/admin/ListBlog'
import Comments from './pages/admin/Comments'
import Users from './pages/admin/Users'
import UnifiedLogin from './components/UnifiedLogin'
import Register from './components/user/Register'
import UserDashboard from './pages/user/UserDashboard'
import 'quill/dist/quill.snow.css'
import { Toaster } from 'react-hot-toast'
import { useAppContext } from './context/AppContext'

function App() {
  const { token, isAdmin, user } = useAppContext();
  return (
    <div>
      <Toaster />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog/:id" element={<Blog />} />

        {/* Unified Login Route */}
        <Route path="/login" element={!token ? <UnifiedLogin /> : (
          isAdmin ? <Navigate to="/admin" /> : <Navigate to="/user/dashboard" />
        )} />

        {/* User Routes */}
        <Route path="/user/login" element={<Navigate to="/login" />} />
        <Route path="/user/register" element={!token ? <Register /> : <Navigate to="/user/dashboard" />} />
        <Route path="/user/dashboard" element={token && user?.role === 'user' ? <UserDashboard /> : <Navigate to="/login" />} />

        {/* Admin Routes */}
        <Route path="/admin" element={token && isAdmin ? <Layout /> : <Navigate to="/login" />}>
          <Route index element={<Dashboard />} />
          <Route path="addblog" element={<AddBlog />} />
          <Route path="listblog" element={<ListBlog />} />
          <Route path="comments" element={<Comments />} />
          <Route path="users" element={<Users />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App










