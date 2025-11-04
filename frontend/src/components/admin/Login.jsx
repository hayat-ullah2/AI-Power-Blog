import React, { useState } from 'react'
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';
//  import axios from 'axios';

function Login() {

  const { axios, login, navigate } = useAppContext()
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post('/api/admin/login', { email, password })
      if (data.success) {
        login(data.token, data.user);
        toast.success(data.message || "Login successful");
        navigate('/admin');
      } else {
        toast.error(data.message || "Login failed")
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    }
  }

 

  return (
    <div className='flex items-center justify-center h-screen '>
      <div className='w-full max-w-sm p-6 max-md:m-6 border border-primary/30 shadow-xl shadow-primary/15 rounded-lg'>
        <div className='flex flex-col items-center justify-center'>
          <h1 className='text-3xl font-bold'><span className='text-primary'>Admin</span>Login</h1>
          <p className='font-light'>Enter Your Credentials to access the Admin Panel</p>
        </div>

        <form onSubmit={handleSubmit} className='mt-6 flex flex-col gap-4 text-gray-600'>
          <div className='flex flex-col'>
            <label className='text-sm font-semibold mt-4'>Email</label>
            <input onChange={e => setEmail(e.target.value)} value={email}
              type="email" placeholder='Enter your email' className='border-b-2 border-gray-300 rounded-md p-2 mt-1 focus:outline-none  focus:ring-primary' required />
          </div>
          <div className='flex flex-col mt-4'>
            <label className='text-sm font-semibold'>Password</label>
            <input onChange={e => setPassword(e.target.value)} value={password}
              type="password" placeholder='Enter your password' className='border-b-2 border-gray-300 rounded-md p-2 mt-1 focus:outline-none  focus:ring-primary' required />
          </div>
          <button type='submit' className='w-full mt-6 bg-primary text-white py-2 rounded-md hover:bg-primary/90 transition-all cursor-pointer duration-200'>Login</button>
        </form>
      </div>
    </div>
  )
}

export default Login





