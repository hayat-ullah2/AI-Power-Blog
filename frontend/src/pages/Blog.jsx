import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { assets } from '../assets/QuickBlog-Assets/QuickBlog-Assets/assets';
import Navbar from '../components/Navbar';
import Moment from 'moment';
import Footer from '../components/Footer';
import Loader from '../components/Loader';
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';

function Blog() {
  const { id } = useParams();
  const { axios } = useAppContext();

  const [data, setData] = useState(null);
  const [comments, setComments] = useState([]);
  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Fetch blog data based on the id from the URL
  const fetchBlogData = async () => {
    try {
      setLoading(true);
      const { data: response } = await axios.get(`/api/blog/${id}`);
      if (response.success) {
        setData(response.blog);
      } else {
        toast.error('Blog not found');
      }
    } catch (error) {
      console.error('Fetch blog error:', error);
      toast.error(error.response?.data?.message || 'Failed to load blog');
    } finally {
      setLoading(false);
    }
  }

  const fetchComments = async () => {
    try {
      const { data: response } = await axios.post('/api/blog/comments', { blogId: id });
      if (response.success) {
        setComments(response.comments);
      }
    } catch (error) {
      console.error('Fetch comments error:', error);
    }
  }

  const addComment = async (e) => {
    e.preventDefault();
    
    if (!name || !content) {
      toast.error('Please fill all fields');
      return;
    }

    try {
      setSubmitting(true);
      const { data: response } = await axios.post('/api/blog/add-comment', {
        blog: id,
        name,
        content
      });

      if (response.success) {
        toast.success(response.message || 'Comment submitted for review');
        setName('');
        setContent('');
        // Refresh comments
        fetchComments();
      } else {
        toast.error(response.message || 'Failed to add comment');
      }
    } catch (error) {
      console.error('Add comment error:', error);
      toast.error(error.response?.data?.message || 'Failed to add comment');
    } finally {
      setSubmitting(false);
    }
  }

  useEffect(() => {
    fetchBlogData();
    fetchComments();
  }, [id])

  return data ? (
    <div className='relative'>
      <img src={assets.gradientBackground} alt="" className='absolute -top-50 -z-1 opacity-50' />
      <Navbar />
      <div className='text-center mt-20 text-gray-600'>
        <p className='text-primary py-4 font-medium'>Published on {Moment(data.createdAt).format('MMMM Do YYYY')}</p>
        <h1 className='text-2xl sm:text-5xl font-semibold max-w-2xl mx-auto text-gray-800'>{data.title}</h1>
        <h2 className='my-5 max-w-lg truncate mx-auto'>{data.subTitle}</h2>
        <p className='inline-block py-1 px-4 rounded-full mb-6 border text-sm border-primary/35 bg-primary/5 font-medium text-primary'>iqbal</p>
      </div>

      <div className='mx-5 max-w-5xl md:mx-auto my-10 mt-6'>
        <img src={data.image} alt="" className='rounded-3xl mb-5' />
        <div className='rich-text max-w-3xl mx-auto' dangerouslySetInnerHTML={{ __html: data.description }}></div>

        {/* comment section */}
        <div className='mt-14 mb-10 max-w-3xl mx-auto'>
          <p className='font-semibold mb-4'>Comments ({comments.length})</p>
          <div className='flex flex-col gap-4'>
            {comments.length > 0 ? (
              comments.map((item, index) => (
                <div key={index} className='relative bg-primary/2 border border-primary/5 max-w-xl p-4 rounded text-gray-600'>
                  <div className='flex items-center gap-3 mb-2'>
                    <img src={assets.user_icon} alt="" className='w-6' />
                    <p className='font-medium'>{item.name}</p>
                  </div>
                  <p className='text-sm max-w-md ml-8'>{item.content}</p>
                  <div className='absolute right-4 bottom-3 flex items-center gap-2 text-xs'>{Moment(item.createdAt).fromNow()}</div>
                </div>
              ))
            ) : (
              <p className='text-gray-500 text-sm'>No comments yet. Be the first to comment!</p>
            )}
          </div>
        </div>
      </div>
      {/* Add comments section */}

      <div className='max-w-3xl mx-auto'>
        <p className='font-semibold mb-4'>Add your comment</p>
        <form onSubmit={addComment} className='flex flex-col gap-4 items-start max-w-lg'>
          <input onChange={(e) => setName(e.target.value)} value={name} type="text" placeholder='Your name' required className='w-full p-4 border border-gray-300 rounded outline-none' />
          <textarea onChange={(e) => setContent(e.target.value)} value={content} placeholder="Write your comment..." className="w-full p-2 border border-gray-300 rounded outline-none h-48" required></textarea>
          <button 
            type='submit' 
            disabled={submitting}
            className='bg-primary text-white rounded p-2 px-8 hover:scale-102 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'
          >
            {submitting ? 'Submitting...' : 'Submit'}
          </button>
        </form>

      </div>
      {/* share on social media */}
      <div className='my-24 max-w-3xl mx-auto'>
        <p className='font-semibold my-4'>Share this artical on Social media</p>
        <div className='flex'>
          <img src={assets.facebook_icon} width={50} alt="" />
          <img src={assets.twitter_icon} width={50} alt="" />
          <img src={assets.googleplus_icon} width={50} alt="" />
        </div>

      </div>
      <Footer />
    </div>

    //</div>
  ) : <Loader />
}

export default Blog