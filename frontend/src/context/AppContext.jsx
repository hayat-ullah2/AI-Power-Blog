

import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

import axios from "axios";
import toast from "react-hot-toast";
import { useEffect } from "react";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;


const AppContext = createContext();

export const AppProvider = ({ children }) => {

  const navigate = useNavigate();

  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [blogs, setBlogs] = useState([]);
  const [input, setInput] = useState('')

  const fetchBlogs = async () => {
    try {
      const { data } = await axios.get('/api/blog/all');
      if (data.success) {
        setBlogs(data.blogs);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error('Fetch blogs error:', error);
      toast.error(error.response?.data?.message || 'Failed to fetch blogs');
    }
  }

  // Login function
  const login = (token, userData) => {
    setToken(token);
    setUser(userData);
    setIsAdmin(userData.role === 'admin' || userData.email === import.meta.env.VITE_ADMIN_EMAIL);
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  };

  // Logout function
  const logout = () => {
    setToken(null);
    setUser(null);
    setIsAdmin(false);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    delete axios.defaults.headers.common['Authorization'];
    navigate('/');
    toast.success('Logged out successfully');
  };

  useEffect(() => {
    fetchBlogs();
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    if (storedToken && storedUser) {
      const userData = JSON.parse(storedUser);
      setToken(storedToken);
      setUser(userData);
      setIsAdmin(userData.role === 'admin' || userData.email === import.meta.env.VITE_ADMIN_EMAIL);
      axios.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
    }
  }, [])
  
  const value = {
    axios, navigate, token, setToken, user, setUser, isAdmin, login, logout, blogs, setBlogs, fetchBlogs, input, setInput
  }


  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export const useAppContext = () => {
  return useContext(AppContext)
}



