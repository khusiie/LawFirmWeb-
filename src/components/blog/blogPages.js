import React from "react";
import { Link } from "react-router-dom";
import { blogPosts } from "../../data/blogData";

const BlogDetailPage = () => {
  return (
    <div className="bg-[#fdf9f5] min-h-screen px-4 py-10 sm:px-6 lg:px-16 font-marcellus">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

        {/* Blog Content */}
        <div className="lg:col-span-2 space-y-10">
          {blogPosts.map((post) => (
            <div key={post.slug} className="space-y-6">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#06182c] leading-tight">
                {post.title}
              </h1>
              <p className="text-gray-600 text-base sm:text-lg">{post.excerpt || post.content.slice(0, 200) + '...'}</p>
              <Link to={`/blog/${post.slug}`}>
                <button className="text-blue-600 hover:underline">
                  Read More
                </button>
              </Link>
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-auto rounded shadow"
              />
              <div className="text-sm text-gray-500 mt-4">
                {post.date || "Date Unknown"} • <span className="text-[#a0785a]">{post.category || "General"}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Search */}
          <div className="bg-[#f9f4ef] p-4 rounded shadow">
            <input
              type="text"
              placeholder="Search..."
              className="w-full border border-gray-300 px-3 py-2 rounded text-sm"
            />
          </div>

          {/* Recent Posts */}
          <div className="bg-[#f9f4ef] p-4 rounded shadow">
            <h2 className="text-lg font-semibold text-[#06182c] mb-4">Recent Posts</h2>
            <div className="space-y-4">
              {blogPosts.slice(0, 2).map((post) => (
                <div key={post.slug} className="flex items-center gap-3">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-14 h-14 object-cover rounded"
                  />
                  <div>
                    <p className="text-sm font-medium">{post.title}</p>
                    <p className="text-xs text-gray-500">{post.date || "Date"}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div className="bg-[#f9f4ef] p-4 rounded shadow">
            <h2 className="text-lg font-semibold text-[#06182c] mb-4">Categories</h2>
            <ul className="space-y-2 text-gray-600 text-sm">
              {[...new Set(blogPosts.map((post) => post.category || "General"))].map((cat) => (
                <li key={cat}>› {cat}</li>
              ))}
            </ul>
          </div>

          {/* Tags */}
          <div className="bg-[#f9f4ef] p-4 rounded shadow">
            <h2 className="text-lg font-semibold text-[#06182c] mb-4">Tags</h2>
            <div className="flex flex-wrap gap-2">
              {["Litigation", "Trademark", "IBC", "GST", "Compliance", "Strategy"].map((tag) => (
                <span key={tag} className="bg-white border border-gray-300 px-3 py-1 text-xs rounded shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default BlogDetailPage;
