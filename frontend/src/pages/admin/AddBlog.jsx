import React, { useEffect, useRef, useState } from 'react'
import { assets, blogCategories } from '../../assets/QuickBlog-Assets/QuickBlog-Assets/assets'
import Quill from 'quill';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

function AddBlog() {

  const { axios, navigate } = useAppContext();
  const editorRef = useRef(null);
  const quillRef = useRef(null);

  const [image, setImage] = useState(false);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState('startup');
  const [isPublished, setIsPublished] = useState(false);
  const [loading, setLoading] = useState(false);

  const generateContent = async () => {
    // Validate title and subtitle
    if (!title || !subtitle) {
      toast.error('Please enter both title and subtitle first');
      return;
    }

    try {
      setLoading(true);
      toast.loading('Generating content with AI...', { id: 'ai-generate' });

      const { data } = await axios.post('/api/blog/generate-content', {
        title,
        subtitle,
        category
      });

      if (data.success) {
        // Set the generated content in Quill editor
        if (quillRef.current) {
          quillRef.current.root.innerHTML = data.content;
        }
        toast.success('Content generated successfully!', { id: 'ai-generate' });
      } else {
        toast.error(data.message || 'Failed to generate content', { id: 'ai-generate' });
      }
    } catch (error) {
      console.error('AI generation error:', error);
      const errorMsg = error.response?.data?.message || 'Failed to generate content';
      const errorDetails = error.response?.data?.details;
      const errorHint = error.response?.data?.hint;
      
      toast.error(errorMsg, { id: 'ai-generate', duration: 5000 });
      
      if (errorDetails) {
        console.error('Error details:', errorDetails);
      }
      if (errorHint) {
        console.log('💡 Hint:', errorHint);
      }
    } finally {
      setLoading(false);
    }
  }

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      
      // Get description from Quill editor
      const description = quillRef.current.root.innerHTML;
      
      // Validate
      if (!title || !description || !category || !image) {
        toast.error('Please fill all required fields');
        setLoading(false);
        return;
      }
      
      // Create FormData
      const formData = new FormData();
      formData.append('image', image);
      formData.append('blog', JSON.stringify({
        title,
        subtitle,
        description,
        category,
        isPublished
      }));
      
      // Submit to API
      const { data } = await axios.post('/api/blog/add', formData);
      
      if (data.success) {
        toast.success(data.message || 'Blog added successfully!');
        // Reset form
        setTitle('');
        setSubtitle('');
        setCategory('startup');
        setIsPublished(false);
        setImage(false);
        quillRef.current.root.innerHTML = '';
        // Navigate to blog list
        navigate('/admin/listblog');
      } else {
        toast.error(data.message || 'Failed to add blog');
      }
    } catch (error) {
      console.error('Add blog error:', error);
      toast.error(error.response?.data?.message || 'Failed to add blog');
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    if (!quillRef.current && editorRef.current) {
      quillRef.current = new Quill(editorRef.current, {
        theme: 'snow',
        modules: {
          toolbar: [
            ['bold', 'italic', 'underline', 'strike', 'blockquote', 'code-block', 'heading', 'normal'],
            [{ 'list': 'ordered' }, { 'list': 'bullet' }],
            ['link', 'image']
          ]
        }
      });
    }
  }, [])
  return (
    <form onSubmit={onSubmitHandler} className='flex-1 bg-blue-50/50 text-gray-600 h-full overflow-scroll'>
      <div className='bg-white w-full max-w-3xl p-4 md:p-10 sm:m-10 shadow rounded'>
        <p>Upload Thumbnail</p>
        <label htmlFor="image">
          <img src={!image ? assets.upload_area : URL.createObjectURL(image)} alt="" className='mt-4 h-full rounded cursor-pointer' />
          <input onChange={(e) => setImage(e.target.files[0])} type="file" id="image" hidden required />
        </label>

        <p className='mt-4'>Blog Title</p>
        <input type="text" placeholder='type here...' required className='w-full max-w-lg mt-2 pt-2 border border-gray-300 outline-none rounded' onChange={e => setTitle(e.target.value)} value={title} />

        <p className='mt-4'>Sub Title</p>
        <input type="text" placeholder='type here...' required className='w-full max-w-lg mt-2 pt-2 border border-gray-300 outline-none rounded' onChange={e => setSubtitle(e.target.value)} value={subtitle} />

        <p className='mt-4'>Blog Description</p>
        <div className='max-w-lg h-74 pb-16 sm:pb-10 pt-2 relative'>
          <div ref={editorRef}></div>
          <button type='button' onClick={generateContent} className='absolute bottom-1 right-2 ml-2 text-xs text-white bg-black/70 px-4 py-1.5 rounded hover:underline cursor-pointer'>Generate with AI</button>
        </div>
        <p className='mt-4'>Blog Category</p>
        <select name="category" className='px-3 py-2 mt-2 text-gray-500 border border-gray-300 outline-none rounded' onChange={e => setCategory(e.target.value)} value={category}>
          <option value="">Select Category</option>
          {blogCategories.map((item, index) => {
            return <option key={index} value={item}>{item}</option>
          })}
        </select>
    <div className='flex gap-2 mt-4'>
          <input type="checkbox" id="isPublished" checked={isPublished} onChange={e => setIsPublished(e.target.checked)} />
          <label htmlFor="isPublished">Publish Now</label>
        </div>
        <div className='flex justify-end mt-4'>
          <button 
            type='submit' 
            disabled={loading}
            className='px-4 py-2 text-white bg-blue-600 rounded hover:bg-blue-700 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'
          >
            {loading ? 'Adding Blog...' : 'Add Blog'}
          </button>
        </div>

      </div>
    </form>
  )
}

export default AddBlog