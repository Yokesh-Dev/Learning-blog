import React from 'react';
import { BlogPost } from '../types/blog';

interface PostCardProps {
  post: BlogPost;
  onClick: () => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onClick }) => {
  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'development':
        return 'bg-blue-500';
      case 'job switch':
        return 'bg-green-500';
      case 'personal':
        return 'bg-purple-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200 cursor-pointer"
    >
      <div className="flex items-center gap-3 mb-4">
        <span
          className={`${getCategoryColor(post.category)} text-white px-3 py-1 rounded-full text-sm font-medium`}
        >
          {post.category}
        </span>
        <span className="text-gray-500 text-sm">•</span>
        <span className="text-gray-500 text-sm">{post.date}</span>
      </div>

      <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
        {post.title}
      </h3>

      <p className="text-gray-600 mb-4 line-clamp-3">
        {post.description}
      </p>

      <div className="flex flex-wrap gap-2">
        {post.tags.map((tag, index) => (
          <span
            key={index}
            className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default PostCard;