import React, { useState } from 'react'
import { assets } from '../../assets/QuickBlog-Assets/QuickBlog-Assets/assets';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

function BlogTableItem({ blogs, fetchBlog, index }) {
    const { axios } = useAppContext();
    const { title, createdAt, _id } = blogs;
    const [deleting, setDeleting] = useState(false);
    const [toggling, setToggling] = useState(false);
    
    const BlogData = new Date(createdAt);

    const handleDelete = async () => {
        if (!window.confirm('Are you sure you want to delete this blog?')) {
            return;
        }

        try {
            setDeleting(true);
            const { data } = await axios.post('/api/blog/delete', { id: _id });
            
            if (data.success) {
                toast.success(data.message || 'Blog deleted successfully');
                fetchBlog(); // Refresh the list
            } else {
                toast.error(data.message || 'Failed to delete blog');
            }
        } catch (error) {
            console.error('Delete blog error:', error);
            toast.error(error.response?.data?.message || 'Failed to delete blog');
        } finally {
            setDeleting(false);
        }
    };

    const handleTogglePublish = async () => {
        try {
            setToggling(true);
            const { data } = await axios.post('/api/blog/toggle-publish', { id: _id });
            
            if (data.success) {
                toast.success(data.message || 'Blog status updated successfully');
                fetchBlog(); // Refresh the list
            } else {
                toast.error(data.message || 'Failed to update blog status');
            }
        } catch (error) {
            console.error('Toggle publish error:', error);
            toast.error(error.response?.data?.message || 'Failed to update blog status');
        } finally {
            setToggling(false);
        }
    };

    return (
        <tr className='border-y border-gray-300'>
            <th className='px-2 py-4'>{index}</th>
            <td className='px-2 py-4'>{title}</td>
            <td className='px-2 py-4 max-sm:hidden'>{BlogData.toDateString()}</td>
            <td className='px-2 py-4 max-sm:hidden'>
                <p className={`${blogs.isPublished ? "text-green-600" : "text-orange-700"}`}>
                    {blogs.isPublished ? "Published" : "Draft"}
                </p>
            </td>
            <td className='px-2 py-4 flex text-xs gap-3'>
                <button 
                    onClick={handleTogglePublish}
                    disabled={toggling}
                    className='border px-2 py-0.5 mt-1 rounded cursor-pointer hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed'
                >
                    {toggling ? 'Updating...' : (blogs.isPublished ? "Unpublish" : "Publish")}
                </button>
                <img 
                    src={assets.cross_icon} 
                    onClick={handleDelete}
                    className={`transition-all w-8 hover:scale-110 cursor-pointer ${deleting ? 'opacity-50' : ''}`}
                    alt="Delete" 
                    title="Delete blog"
                />
            </td>
        </tr>
    )
}

export default BlogTableItem