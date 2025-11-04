import React, { useState, useEffect } from 'react'
import { blogCategories } from '../assets/QuickBlog-Assets/QuickBlog-Assets/assets'
import { motion } from 'framer-motion'
import BlogCard from './BlogCard'
import { useAppContext } from '../context/AppContext'

function BlogList() {
    const { blogs, fetchBlogs } = useAppContext()
    const [menu, setMenu] = useState('All')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const loadBlogs = async () => {
            setLoading(true)
            await fetchBlogs()
            setLoading(false)
        }
        loadBlogs()
    }, [])

    // Filter blogs based on selected category
    const filteredBlogs = blogs.filter(blog => menu === 'All' || blog.category === menu)

    return (
        <div>
            <div className='flex justify-center gap-4 sm:gap-8 my-10 relative'>
                {blogCategories.map((item) => (
                    <div key={item} className='relative'>
                        <button onClick={() => setMenu(item)} className={`cursor-pointer text-gray-500 ${menu === item && ' text-white px-4 pt-0.5'}`}>
                            {item}
                            {menu === item && (
                                <motion.div
                                    layoutId='underline'
                                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                                    className='absolute right-0 left-0 h-7 top-0 -z-1 bg-primary rounded-full'></motion.div>
                            )}
                        </button>
                    </div>
                ))}
            </div>
            
            {loading ? (
                <div className='flex justify-center items-center py-20'>
                    <div className='text-gray-500'>Loading blogs...</div>
                </div>
            ) : filteredBlogs.length === 0 ? (
                <div className='flex justify-center items-center py-20'>
                    <div className='text-gray-500'>No blogs found in this category</div>
                </div>
            ) : (
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4 sm:px-0'>
                    {filteredBlogs.map((blog) => (
                        <div key={blog._id} className='max-w-2xl mx-auto mb-8'>
                            <BlogCard blog={blog} />
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default BlogList