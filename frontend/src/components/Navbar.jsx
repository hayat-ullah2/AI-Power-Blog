import React from 'react'
import { assets } from '../assets/QuickBlog-Assets/QuickBlog-Assets/assets'
// import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

function Navbar() {
  const { navigate, token, user, isAdmin, logout } = useAppContext()
  
  return (
    <div className='flex justify-between items-center py-5 mx-8 sm:mx-20 xl:mx-32'>
      <img onClick={() => navigate('/')} src={assets.logo} alt="logo" className='w-32 sm:w-44 cursor-pointer' />
      
      <div className='flex items-center gap-3'>
        {token ? (
          <>
            <button 
              onClick={() => navigate(isAdmin ? '/admin' : '/user/dashboard')} 
              className='flex items-center gap-2 rounded-full text-sm cursor-pointer text-white bg-primary px-6 py-2.5 shadow-md hover:bg-gray-600 transition duration-300'
            >
              Dashboard
              <img src={assets.arrow} alt='arrow' className='w-3' />
            </button>
            <button 
              onClick={logout} 
              className='flex items-center gap-2 rounded-full text-sm cursor-pointer text-white bg-red-600 px-6 py-2.5 shadow-md hover:bg-red-700 transition duration-300'
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <button 
              onClick={() => navigate('/login')} 
              className='flex items-center gap-2 rounded-full text-sm cursor-pointer text-primary border border-primary px-6 py-2.5 shadow-md hover:bg-primary hover:text-white transition duration-300'
            >
              Login
            </button>
            <button 
              onClick={() => navigate('/user/register')} 
              className='flex items-center gap-2 rounded-full text-sm cursor-pointer text-white bg-primary px-6 py-2.5 shadow-md hover:bg-gray-600 transition duration-300'
            >
              Sign Up
              <img src={assets.arrow} alt='arrow' className='w-3' />
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default Navbar


