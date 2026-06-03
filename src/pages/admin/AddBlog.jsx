import React, { useEffect, useRef, useState } from 'react'
import { assets, blogCategories } from '../../assets/assets'
import Quill from 'quill';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';
import { parse } from 'marked'

const AddBlog = () => {

    const { axios } = useAppContext()

    // Loading states
    const [isAdding, setIsAdding] = useState(false)
    const [loading, setLoading] = useState(false)

    // Quill editor references
    const editorRef = useRef(null)
    const quillRef = useRef(null)

    // Form states
    const [image, setImage] = useState(false);
    const [title, setTitle] = useState('');
    const [subTitle, setSubTitle] = useState('');
    const [category, setCategory] = useState('Startup');
    const [isPublished, setIsPublished] = useState(false);

    // Generate blog content using AI based on title and image
    const generateContent = async () => {
        if (!title) return toast.error('Please enter a title')

        try {
            setLoading(true);

            let imageBase64 = null;
            if (image) {
                // Convert file to base64
                const reader = new FileReader();
                reader.readAsDataURL(image);
                await new Promise((resolve) => {
                    reader.onload = () => {
                        imageBase64 = reader.result;
                        resolve();
                    };
                });
            }

            const { data } = await axios.post('/api/blog/generate', {
                title,
                subTitle,
                image: imageBase64
            })

            if (data.success) {
                quillRef.current.root.innerHTML = data.content // Removed parse() as Prompt requests HTML
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        } finally {
            setLoading(false)
        }
    }

    // Handle form submission to add new blog
    const onSubmitHandler = async (e) => {
        try {
            e.preventDefault();
            setIsAdding(true)

            // Prepare blog data object
            const blog = {
                title,
                subTitle,
                description: quillRef.current.root.innerHTML,
                category,
                isPublished
            }

            // Create FormData for file upload
            const formData = new FormData();
            formData.append('blog', JSON.stringify(blog))
            formData.append('image', image)

            const { data } = await axios.post('/api/blog/add', formData);

            if (data.success) {
                toast.success(data.message);
                // Reset form fields
                setImage(false)
                setTitle('')
                setSubTitle('')
                quillRef.current.root.innerHTML = ''
                setCategory('Startup')
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            // Handle error from backend (multer, validation, etc.)
            if (error.response && error.response.data && error.response.data.message) {
                toast.error(error.response.data.message);
            } else {
                toast.error(error.message || 'Failed to add blog');
            }
        } finally {
            setIsAdding(false)
        }
    }

    // Initialize Quill editor on component mount
    useEffect(() => {
        // Initiate Quill only once
        if (!quillRef.current && editorRef.current) {
            quillRef.current = new Quill(editorRef.current, { theme: 'snow' })
        }
    }, [])

  return (
    <form onSubmit={onSubmitHandler} className='flex-1 bg-blue-50/50 text-gray-600 h-full overflow-scroll'>
      <div className='bg-white w-full max-w-3xl p-4 md:p-10 sm:m-10 shadow rounded'>

        {/* Upload thumbnail section */}
        <p>Upload thumbnail</p>
        <label htmlFor="image">
            <img
              src={!image ? assets.upload_area : URL.createObjectURL(image)}
              alt=""
              className='mt-2 h-16 rounded cursor-pointer'
            />
            <input
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  // Validate file type
                  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
                  if (!allowedTypes.includes(file.type)) {
                    toast.error('Invalid file type. Only JPEG, PNG, WebP and GIF images are allowed.');
                    e.target.value = ''; // Clear the input
                    return;
                  }
                  // Validate file size (5MB)
                  if (file.size > 5 * 1024 * 1024) {
                    toast.error('File too large. Maximum size is 5MB');
                    e.target.value = ''; // Clear the input
                    return;
                  }
                  setImage(file);
                }
              }}
              type="file"
              id='image'
              hidden
              required
            />
        </label>

        {/* Blog title input */}
        <p className='mt-4'>Blog title</p>
        <input
          type="text"
          placeholder='Type here'
          required
          className='w-full max-w-lg mt-2 p-2 border border-gray-300 outline-none rounded'
          onChange={(e) => setTitle(e.target.value)}
          value={title}
        />

        {/* Sub title input */}
        <p className='mt-4'>Sub title</p>
        <input
          type="text"
          placeholder='Type here'
          required
          className='w-full max-w-lg mt-2 p-2 border border-gray-300 outline-none rounded'
          onChange={(e) => setSubTitle(e.target.value)}
          value={subTitle}
        />

        {/* Blog description editor with AI generation */}
        <p className='mt-4'>Blog Description</p>
        <div className='max-w-lg h-74 pb-16 sm:pb-10 pt-2 relative'>
            {/* Quill editor container */}
            <div ref={editorRef}></div>

            {/* Loading spinner overlay */}
            {loading && (
            <div className='absolute right-0 top-0 bottom-0 left-0 flex items-center justify-center bg-black/10 mt-2'>
                <div className='w-8 h-8 rounded-full border-2 border-t-white animate-spin'></div>
            </div> )}

            {/* AI generation button */}
            <button
              disabled={loading}
              type='button'
              onClick={generateContent}
              className='absolute bottom-1 right-2 ml-2 text-xs text-white bg-black/70 px-4 py-1.5 rounded hover:underline cursor-pointer'
            >
              Generate with AI
            </button>
        </div>

        {/* Category selection */}
        <p className='mt-4'>Blog category</p>
        <select
          onChange={(e) => setCategory(e.target.value)}
          name="category"
          className='mt-2 px-3 py-2 border text-gray-500 border-gray-300 outline-none rounded'
        >
            <option value="">Select category</option>
            {blogCategories.map((item, index) => {
                return <option key={index} value={item}>{item}</option>
            })}
        </select>

        {/* Publish checkbox */}
        <div className='flex gap-2 mt-4'>
            <p>Publish Now</p>
            <input
              type="checkbox"
              checked={isPublished}
              className='scale-125 cursor-pointer'
              onChange={(e) => setIsPublished(e.target.checked)}
            />
        </div>

        {/* Submit button */}
        <button
          disabled={isAdding}
          type="submit"
          className='mt-8 w-40 h-10 bg-primary text-white rounded cursor-pointer text-sm'
        >
            {isAdding ? 'Adding...' : 'Add Blog'}
        </button>

      </div>
    </form>
  )
}

export default AddBlog
