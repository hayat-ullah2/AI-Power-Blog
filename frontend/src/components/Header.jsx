import React from 'react'
import { assets } from '../assets/QuickBlog-Assets/QuickBlog-Assets/assets'

function Header() {
    return (
        <div className='mx-8 sm:mx-16 xl:mx-24 relative'>
            <div className=' text-center mt-20 mb-8'>
                <div className='inline-flex items-center gap-4 justify-center  text-sm mb-4 border border-primary/40 bg-primary/10 px-6 py-1.5 rounded-full text-primary '>
                    <p>New: AI Features Integrated</p>
                    <img src={assets.star_icon} className='w-2.5' alt="" />
                </div>
                <h1 className='text-3xl sm:text-6xl font-semibold sm:leading-16 text-gray-700'>Your own <span className='text-primary'>blogging</span> <br /> platform..</h1>
                <p className='my-6 sm:my-8 max-w-2xl m-auto text-gray-500 max-sm:text-xs'>
                    "To lead a unique, united community renowned for empowerment, innovation, and shared success."
                    Mission
                    "Transforming lives through education, healthcare, and sustainable support, fostering lasting growth and success."
                </p>
                <form className='flex justify-between max-w-lg max-sm:scale-75 border border-gray-500 bg-white rounded overflow-hidden mx-auto'>
                    <input type="text" placeholder='search for a blogs' required className='w-full pl-4 outline-none' />
                    <button type='submit' className='bg-primary text-white px-8 py-2 m-1.5 rounded  hover:scale-105 transition-all cursor-pointer'>Search</button>
                </form>

            </div>
            <img src={assets.gradientBackground} alt="" className='absolute -top-50 -z-1 opacity-1' />
        </div>
    )
}

export default Header