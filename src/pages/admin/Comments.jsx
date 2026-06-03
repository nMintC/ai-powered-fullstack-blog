import React, { useEffect, useState } from 'react'
import { comments_data } from '../../assets/assets'
import CommentTableItem from '../../components/admin/CommentTableItem'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'
import FilterComponent from '../../components/FilterComponent'

const Comments = () => {

    // State management
    const [comments, setComments] = useState([]) // Store all comments from API
    const [blogs, setBlogs] = useState([]) // Store list of blogs for filter
    // const [filter, setFilter] = useState('Not Approved') // Removed old filter state

    const {axios} = useAppContext();

    // Fetch comments from API
    const fetchComments = async (filters = {})=>{
        try {
          const queryParams = new URLSearchParams();
          if(filters.status) queryParams.append('status', filters.status);
          if(filters.startDate) queryParams.append('startDate', filters.startDate);
          if(filters.endDate) queryParams.append('endDate', filters.endDate);
          if(filters.blogId) queryParams.append('blogId', filters.blogId);

          const { data } = await axios.get(`/api/admin/comments?${queryParams.toString()}`)
          data.success ? setComments(data.comments) : toast.error(data.message)
        } catch (error) {
          toast.error(error.message)
        }
    }

    // Fetch blogs list for filter dropdown
    const fetchBlogs = async () => {
      try {
        const { data } = await axios.get('/api/admin/blogs');
        if (data.success) {
          setBlogs(data.blogs);
        }
      } catch (error) {
        toast.error("Failed to load blogs for filter");
      }
    }

    // Fetch comments and blogs on component mount
    useEffect(()=>{
        fetchComments()
        fetchBlogs()
    },[])

  return (
    <div className='flex-1 pt-5 px-5 sm:pt-12 sm:pl-16 bg-blue-50/50'>
      {/* Header with title and filter buttons */}
      <div className='flex flex-col gap-2 mb-4'>
        <h1>Comments</h1>
        <FilterComponent type="comment-admin" onFilterChange={fetchComments} blogs={blogs} />
      </div>

      {/* Comments table */}
      <div className='relative h-4/5 max-w-3xl overflow-x-auto mt-4 bg-white shadow rounded-lg scrollbar-hide'>
        <table className="w-full text-sm text-gray-500">
            {/* Table header */}
            <thead className="text-xs text-gray-700 text-left uppercase">
                <tr>
                    <th scope="col" className="px-6 py-3"> Blog Title & Comment </th>
                    <th scope="col" className="px-6 py-3 max-sm:hidden"> Date </th>
                    <th scope="col" className="px-6 py-3"> Action </th>
                </tr>
            </thead>
            {/* Table body - filtered comments */}
            <tbody>
                {comments.map((comment, index)=> <CommentTableItem key={comment._id} comment={comment} index={index + 1} fetchComments={fetchComments} />)}
            </tbody>
        </table>
      </div>
    </div>
  )
}

export default Comments
