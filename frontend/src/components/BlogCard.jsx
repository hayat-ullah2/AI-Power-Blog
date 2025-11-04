import React from 'react'
import { useNavigate } from 'react-router-dom'

function BlogCard({ blog }) {
  const { title, description, category, image, _id } = blog;
  const navigate = useNavigate();
  return (
    <div onClick={() => navigate(`/blog/${_id}`)} className='bg-white shadow-md rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition-shadow duration-300'>
      <img src={image} alt="" className='aspect-video' />
      <span className='ml-5 mt-4 px-3 py-1 inline-block bg-primary/20 rounded-full text-primary text-xs'>{category}</span>
      <div className='p-5'>
        <h2 className='mb-2 font-medium text-gray-900'>{title}</h2>
        <p className='text-gray-600 mb-3 text-xs' dangerouslySetInnerHTML={{ "__html": description.slice(0, 80) }}></p>
        {/* <a href={`/blog/${_id}`} className='inline-block mt-4 text-primary hover:underline'>Read more</a> */}
      </div>
    </div>
  )
}

export default BlogCard