import React, { useEffect, useState } from 'react'
import { blogCategories } from '../assets/assets'
import BlogCard from './BlogCard'
import { useAppContext } from '../context/AppContext'
import FilterComponent from './FilterComponent'

const BlogList = () => {

    const [blogs, setBlogs] = useState([])
    const [currentPage, setCurrentPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)
    const [totalBlogs, setTotalBlogs] = useState(0)
    const blogsPerPage = 12

    const {input, axios} = useAppContext()

    // Store custom filters
    const [filters, setFilters] = useState({});

    const fetchBlogs = async (page = 1) => {
        try {
            const queryParams = new URLSearchParams();
            if(filters.category) queryParams.append('category', filters.category);
            if(filters.tags) queryParams.append('tags', filters.tags);
            if(filters.author) queryParams.append('author', filters.author); // Generic author kept in state just in case, but UI removed
            if(filters.sort) queryParams.append('sort', filters.sort);
            if(input) queryParams.append('q', input);

            queryParams.append('page', page);
            queryParams.append('limit', blogsPerPage);

            // Determine endpoint: search or getAll
            // Note: If input (q) is present, we must use /api/blog/search?q=... because /all doesn't support text search (unless we updated it to).
            // searchBlogs supports q, category, tags, author.
            // getAllBlogs supports category, tags, author.
            // So if input is present, use search. If not, use all.
            const endpoint = input ? '/api/blog/search' : '/api/blog/all';

            const { data } = await axios.get(`${endpoint}?${queryParams.toString()}`);

            if (data.success) {
                setBlogs(data.blogs);
                setTotalPages(data.pagination.totalPages);
                setTotalBlogs(data.pagination.totalBlogs || data.pagination.totalResults); // One returns totalBlogs, other totalResults
                setCurrentPage(data.pagination.currentPage);
            }
        } catch (error) {
            console.error(error);
        }
    }

    // Effect to fetch blogs when page, input, or filters change
    useEffect(() => {
        // Debounce search input if needed, but for now simple effect
        const timer = setTimeout(() => {
             fetchBlogs(currentPage);
        }, 300); // 300ms debounce for typing
        return () => clearTimeout(timer);
    }, [currentPage, input, filters]);

    // Reset to page 1 when filters or input change implies new result set
    useEffect(() => {
        setCurrentPage(1);
    }, [input, filters]);


    const handleFilterChange = (newFilters) => {
        setFilters(newFilters);
        // currentPage reset handled by useEffect above
    }

    // Page navigation
    const goToPage = (pageNumber) => {
      setCurrentPage(pageNumber)
      const blogGrid = document.getElementById('blog-grid')
      if (blogGrid) {
        const gridTop = blogGrid.offsetTop - 100
        window.scrollTo({ top: gridTop, behavior: 'smooth' })
      }
    }

  return (
    <div>
      {/* Filters */}
      <div className='flex justify-center my-10'>
         <FilterComponent type="blog-public" onFilterChange={handleFilterChange} />
      </div>

      {/* Blog Grid */}
      <div id="blog-grid" className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8 mb-8 mx-8 sm:mx-16 xl:mx-40'>
        {blogs.map((blog)=> <BlogCard key={blog._id} blog={blog}/>)}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className='flex justify-center items-center gap-2 mb-24 mx-8'>
          <button
            onClick={() => currentPage > 1 && goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className={`px-4 py-2 rounded-md border ${
              currentPage === 1
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-white text-gray-700 hover:bg-gray-50 cursor-pointer'
            }`}
          >
            ← Previous
          </button>

          <div className='flex gap-2 max-w-[50vw] overflow-x-auto scrollbar-hide'>
            {[...Array(totalPages)].map((_, index) => {
              const pageNumber = index + 1
              if (
                pageNumber === 1 ||
                pageNumber === totalPages ||
                (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
              ) {
                return (
                  <button
                    key={pageNumber}
                    onClick={() => goToPage(pageNumber)}
                    className={`min-w-[40px] h-10 rounded-md border ${
                      currentPage === pageNumber
                        ? 'bg-primary text-white border-primary'
                        : 'bg-white text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {pageNumber}
                  </button>
                )
              } else if (
                pageNumber === currentPage - 2 ||
                pageNumber === currentPage + 2
              ) {
                return <span key={pageNumber} className='px-2 py-2'>...</span>
              }
              return null
            })}
          </div>

          <button
            onClick={() => currentPage < totalPages && goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`px-4 py-2 rounded-md border ${
              currentPage === totalPages
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-white text-gray-700 hover:bg-gray-50 cursor-pointer'
            }`}
          >
            Next →
          </button>
        </div>
      )}

      {/* Blog Count Info */}
      {totalBlogs > 0 && (
        <div className='text-center text-gray-500 text-sm mb-8'>
          Showing {(currentPage - 1) * blogsPerPage + 1} - {Math.min(currentPage * blogsPerPage, totalBlogs)} of {totalBlogs} blogs
        </div>
      )}

      {/* No Results */}
      {totalBlogs === 0 && (
        <div className='text-center text-gray-500 py-12'>
          No blogs found. Try a different category or search term.
        </div>
      )}
    </div>
  )
}
export default BlogList
