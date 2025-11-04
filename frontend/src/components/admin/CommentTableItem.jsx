import React, { useState } from 'react'
import { assets } from '../../assets/QuickBlog-Assets/QuickBlog-Assets/assets';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

function CommentTableItem({ comment, fetchComments }) {
    const { axios } = useAppContext();
    const { blog, createdAt, _id, isApproved } = comment;
    const [deleting, setDeleting] = useState(false);
    const [approving, setApproving] = useState(false);
    
    const BlogData = new Date(createdAt);

    const handleDelete = async () => {
        if (!window.confirm('Are you sure you want to delete this comment?')) {
            return;
        }

        try {
            setDeleting(true);
            const { data } = await axios.post('/api/admin/delete-comment', { id: _id });
            
            if (data.success) {
                toast.success(data.message || 'Comment deleted successfully');
                fetchComments(); // Refresh the list
            } else {
                toast.error(data.message || 'Failed to delete comment');
            }
        } catch (error) {
            console.error('Delete comment error:', error);
            toast.error(error.response?.data?.message || 'Failed to delete comment');
        } finally {
            setDeleting(false);
        }
    };

    const handleApprove = async () => {
        try {
            setApproving(true);
            const { data } = await axios.post('/api/admin/approve-comment', { id: _id });
            
            if (data.success) {
                toast.success(data.message || 'Comment approved successfully');
                fetchComments(); // Refresh the list
            } else {
                toast.error(data.message || 'Failed to approve comment');
            }
        } catch (error) {
            console.error('Approve comment error:', error);
            toast.error(error.response?.data?.message || 'Failed to approve comment');
        } finally {
            setApproving(false);
        }
    };

    return (
        <tr className='border-y border-gray-300'>
            <td className='px-6 py-4'>
                <b className='font-medium text-gray-600'>Blog</b>: {blog?.title || 'Unknown Blog'}
                <br />
                <br />
                <b className='font-medium text-gray-600'>Name</b>: {comment.name}
                <br />
                <b className='font-medium text-gray-600'>Comment</b>: {comment.content}
            </td>
            <td className='px-6 py-4 max-sm:hidden'>
                {BlogData.toLocaleDateString()}
            </td>
            <td className='px-6 py-4'>
                <div className='inline-flex gap-4 items-center'>
                    {!isApproved ? (
                        <img 
                            src={assets.tick_icon} 
                            onClick={handleApprove}
                            className={`w-5 hover:scale-110 transition-all cursor-pointer ${approving ? 'opacity-50' : ''}`}
                            alt="Approve"
                            title="Approve comment"
                        />
                    ) : (
                        <p className='text-xs border border-green-600 bg-green-100 text-green-600 rounded-full px-3 py-1'>
                            Approved
                        </p>
                    )}
                    <img 
                        src={assets.bin_icon} 
                        onClick={handleDelete}
                        alt="Delete" 
                        className={`w-5 hover:scale-110 transition-all cursor-pointer ${deleting ? 'opacity-50' : ''}`}
                        title="Delete comment"
                    />
                </div>
            </td>
        </tr>
    )
}

export default CommentTableItem