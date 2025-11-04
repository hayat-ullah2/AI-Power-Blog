import React, { useEffect, useState } from 'react'
import CommentTableItem from '../../components/admin/CommentTableItem';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

function Comments() {
  const { axios } = useAppContext();
  const [comments, setComments] = useState([]);
  const [filter, setFilter] = useState('Not approved');
  const [loading, setLoading] = useState(true);

  const fetchComments = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/api/admin/comments');
      if (data.success) {
        setComments(data.comments);
      } else {
        toast.error(data.message || 'Failed to fetch comments');
      }
    } catch (error) {
      console.error('Fetch comments error:', error);
      toast.error(error.response?.data?.message || 'Failed to fetch comments');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchComments();
  }, [])
  return (
    <div className='flex-1 pt-5 px-5 sm:pt-12 sm:pl-16 bg-blue-50/50'>
      <div className='flex justify-between items-center max-w-3xl'>
        <h1>Comments</h1>
        <div className='flex gap-4'>
          <button onClick={() => setFilter('Approved')} className={`shadow-custom-sm border rounded-full px-4 py-1 cursor-pointer text-xs ${filter === 'Approved' ? 'text-primary' : 'text-gray-700'}`}>Approved</button>

          <button onClick={() => setFilter('Not approved')} className={`shadow-custom-sm border rounded-full px-4 py-1 cursor-pointer text-xs ${filter === 'Not approved' ? 'text-primary' : 'text-gray-700'}`}>Not Approved</button>
        </div>
      </div>
      <div className='relative h-4/5 max-w-3xl overflow-x-auto mt-4 bg-white shadow rounded-lg scrollbar-hide'>
        <table className='w-full text-sm text-gray-500'>
          <thead className='text-xs text-gray-500 text-left uppercase'>
            <tr>
              <th scope='col' className='px-6 py-3'>Blog Title & Comments</th>
              <th scope='col' className='px-6 py-3 max-sm:hidden'>Date</th>
              <th scope='col' className='px-6 py-3'>Action</th>


            </tr>

          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="3" className="text-center py-10 text-gray-500">
                  Loading comments...
                </td>
              </tr>
            ) : (
              (() => {
                const filteredComments = comments.filter(comment => {
                  if (filter === 'Approved') {
                    return comment.isApproved === true;
                  }
                  return comment.isApproved === false;
                });

                return filteredComments.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="text-center py-10 text-gray-500">
                      No {filter.toLowerCase()} comments
                    </td>
                  </tr>
                ) : (
                  filteredComments.map((comment, index) => (
                    <CommentTableItem key={comment._id} comment={comment} index={index + 1} fetchComments={fetchComments} />
                  ))
                );
              })()
            )}
          </tbody>

        </table>
      </div>

    </div>
  )
}

export default Comments

// import React, { useEffect, useState } from 'react';
// import { comments_data } from '../../assets/QuickBlog-Assets/QuickBlog-Assets/assets';
// import CommentTableItem from '../../components/admin/CommentTableItem';

// // Filter constants to avoid typo issues
// const FILTERS = {
//   APPROVED: 'Approved',
//   NOT_APPROVED: 'Not approved',
// };

// function Comments() {
//   const [comments, setComments] = useState([]);
//   const [filter, setFilter] = useState(FILTERS.NOT_APPROVED);

//   // Load static comment data
//   const fetchComments = () => {
//     setComments(comments_data);
//   };

//   useEffect(() => {
//     fetchComments();
//   }, []);

//   // Filter comments based on current filter
//   const filteredComments = comments.filter((comment) =>
//     filter === FILTERS.APPROVED ? comment.isApproved === true : comment.isApproved === false
//   );

//   return (
//     <div className='flex-1 pt-5 px-5 sm:pt-12 sm:pl-16 bg-blue-50/50'>
//       <div className='flex justify-between items-center max-w-3xl'>
//         <h1 className='text-xl font-semibold'>Comments</h1>
//         <div className='flex gap-4'>
//           <button
//             onClick={() => setFilter(FILTERS.APPROVED)}
//             className={`shadow-custom-sm border rounded-full px-4 py-1 cursor-pointer text-xs ${
//               filter === FILTERS.APPROVED ? 'text-primary' : 'text-gray-700'
//             }`}
//           >
//             Approved
//           </button>
//           <button
//             onClick={() => setFilter(FILTERS.NOT_APPROVED)}
//             className={`shadow-custom-sm border rounded-full px-4 py-1 cursor-pointer text-xs ${
//               filter === FILTERS.NOT_APPROVED ? 'text-primary' : 'text-gray-700'
//             }`}
//           >
//             Not Approved
//           </button>
//         </div>
//       </div>

//       <div className='relative h-4/5 max-w-3xl overflow-x-auto mt-4 bg-white shadow rounded-lg scrollbar-hide'>
//         <table className='w-full text-sm text-gray-500'>
//           <thead className='text-xs text-gray-500 text-left uppercase'>
//             <tr>
//               <th scope='col' className='px-6 py-3'>Blog Title & Comments</th>
//               <th scope='col' className='px-6 py-3 max-sm:hidden'>Date</th>
//               <th scope='col' className='px-6 py-3'>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filteredComments.length > 0 ? (
//               filteredComments.map((comment, index) => (
//                 <CommentTableItem
//                   key={comment._id || index}
//                   comment={comment}
//                   index={index + 1}
//                   fetchComments={fetchComments}
//                 />
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="3" className="text-center py-4 text-gray-400">
//                   No comments to display
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// export default Comments;
