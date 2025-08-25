// components/blog/BlogDetail.js
import React from 'react';
import { useParams } from 'react-router-dom';

const BlogDetail = () => {
  const { slug } = useParams();

  // Ideally you fetch blog content by slug from backend or local data
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4 capitalize">{slug.replace(/-/g, ' ')}</h1>
      <p>This is the detailed content for: {slug}</p>
      {/* Replace with real blog content logic */}
    </div>
  );
};

export default BlogDetail;
