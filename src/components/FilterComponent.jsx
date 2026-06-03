import React, { useState } from 'react';
import { blogCategories } from '../assets/assets';

const FilterComponent = ({ type, onFilterChange, blogs = [] }) => {
    const [filters, setFilters] = useState({
        category: '',
        status: '',
        tags: '',
        author: '',
        startDate: '',
        endDate: '',
        blogId: '',
        sort: 'newest' // Default sort
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        const newFilters = { ...filters, [name]: value };
        setFilters(newFilters);
        onFilterChange(newFilters);
    };

    const handleClear = () => {
        const cleared = {
            category: '',
            status: '',
            tags: '',
            author: '',
            startDate: '',
            endDate: '',
            blogId: '',
            sort: 'newest'
        };
        setFilters(cleared);
        onFilterChange(cleared);
    };

    return (
        <div className="bg-white p-4 rounded-lg shadow-sm mb-6 flex flex-wrap gap-4 items-end">
            {/* Category Filter - For Blogs */}
            {(type === 'blog-public' || type === 'blog-admin') && (
                <div className="flex flex-col gap-1">
                    <label className="text-xs text-gray-500 font-medium">Category</label>
                    <select
                        name="category"
                        value={filters.category}
                        onChange={handleChange}
                        className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary w-40"
                    >
                        <option value="">All Categories</option>
                        {blogCategories.map((cat) => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>
            )}

            {/* Status Filter - For Admin Blogs & Comments */}
            {(type === 'blog-admin') && (
                <div className="flex flex-col gap-1">
                    <label className="text-xs text-gray-500 font-medium">Status</label>
                    <select
                        name="status"
                        value={filters.status}
                        onChange={handleChange}
                        className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary w-32"
                    >
                        <option value="">All</option>
                        <option value="published">Published</option>
                        <option value="draft">Draft</option>
                    </select>
                </div>
            )}

            {/* Comment Status Filter */}
            {type === 'comment-admin' && (
                <div className="flex flex-col gap-1">
                    <label className="text-xs text-gray-500 font-medium">Status</label>
                    <select
                        name="status"
                        value={filters.status}
                        onChange={handleChange}
                        className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary w-32"
                    >
                        <option value="">All</option>
                        <option value="approved">Approved</option>
                        <option value="pending">Pending</option>
                    </select>
                </div>
            )}

            {/* Tags Filter - For Blogs */}
            {/* Sort Filter - For Admin & Public Blogs (Replaces Tags/Author) */}
             {(type === 'blog-admin' || type === 'blog-public') && (
                <div className="flex flex-col gap-1">
                    <label className="text-xs text-gray-500 font-medium">Sort By</label>
                    <select
                        name="sort"
                        value={filters.sort}
                        onChange={handleChange}
                        className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary w-40"
                    >
                        <option value="newest">Newest</option>
                        <option value="most-comments">Most Popular</option>
                        <option value="oldest">Oldest</option>
                    </select>
                </div>
            )}



            {/* Blog Selection Filter - For Comments */}
            {(type === 'comment-admin') && (
                <div className="flex flex-col gap-1">
                    <label className="text-xs text-gray-500 font-medium">Select Blog</label>
                    <select
                        name="blogId"
                        value={filters.blogId}
                        onChange={handleChange}
                        className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary w-48"
                    >
                        <option value="">All Blogs</option>
                        {blogs.map((blog) => (
                            <option key={blog._id} value={blog._id}>{blog.title}</option>
                        ))}
                    </select>
                </div>
            )}

            <button
                onClick={handleClear}
                className="px-4 py-2 bg-gray-100 text-gray-600 rounded text-sm hover:bg-gray-200 transition-colors h-[38px]"
            >
                Clear
            </button>
        </div>
    );
};

export default FilterComponent;
