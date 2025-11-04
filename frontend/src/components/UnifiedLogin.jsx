import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';

function UnifiedLogin() {
  const { axios, login, navigate } = useAppContext();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error('Please enter email and password');
      return;
    }

    setLoading(true);

    // First, try admin login
    try {
      const { data } = await axios.post('/api/admin/login', { email, password });
      
      if (data.success) {
        // Admin login successful
        login(data.token, data.user);
        toast.success('Welcome Admin!');
        navigate('/admin');
        setLoading(false);
        return;
      }
    } catch (adminError) {
      // Admin login failed, try user login
      try {
        const { data } = await axios.post('/api/user/login', { email, password });
        
        if (data.success) {
          // User login successful
          login(data.token, data.user);
          toast.success('Welcome back!');
          navigate('/user/dashboard');
          setLoading(false);
          return;
        } else {
          toast.error(data.message || 'Login failed');
        }
      } catch (userError) {
        // Both failed
        toast.error(userError.response?.data?.message || 'Invalid credentials');
      }
    }
    
    setLoading(false);
  };

  return (
    <div className='flex items-center justify-center min-h-screen bg-gray-50'>
      <div className='w-full max-w-md p-8 m-4 bg-white rounded-lg shadow-lg'>
        <div className='text-center mb-8'>
          <h1 className='text-3xl font-bold text-gray-900'>
            Welcome Back
          </h1>
          <p className='text-gray-600 mt-2'>
            Sign in to your account
          </p>
        </div>

        <form onSubmit={handleSubmit} className='space-y-6'>
          <div>
            <label htmlFor='email' className='block text-sm font-medium text-gray-700 mb-2'>
              Email Address
            </label>
            <input
              id='email'
              type='email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder='Enter your email'
              className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
              required
            />
          </div>

          <div>
            <label htmlFor='password' className='block text-sm font-medium text-gray-700 mb-2'>
              Password
            </label>
            <input
              id='password'
              type='password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder='Enter your password'
              className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
              required
            />
          </div>

          <button
            type='submit'
            disabled={loading}
            className='w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className='mt-6 text-center'>
          <p className='text-sm text-gray-600'>
            Don't have an account?{' '}
            <button
              onClick={() => navigate('/user/register')}
              className='text-blue-600 hover:text-blue-700 font-medium'
            >
              Sign up
            </button>
          </p>
        </div>

        <div className='mt-4 text-center'>
          <p className='text-xs text-gray-500'>
            Admin or User? We'll detect automatically
          </p>
        </div>
      </div>
    </div>
  );
}

export default UnifiedLogin;
