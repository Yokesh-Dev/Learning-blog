import React from 'react';
import { X, Calendar, User, Clock } from 'lucide-react';
import { BlogPost } from '../types/blog';

interface PostDetailProps {
  post: BlogPost | null;
  isOpen: boolean;
  onClose: () => void;
}

const PostDetail: React.FC<PostDetailProps> = ({ post, isOpen, onClose }) => {
  if (!isOpen || !post) return null;

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'development':
        return 'bg-blue-500 text-white';
      case 'job switch':
        return 'bg-green-500 text-white';
      case 'personal':
        return 'bg-purple-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const getReadingTime = (content: string) => {
    const wordsPerMinute = 200;
    const wordCount = content.split(' ').length;
    const readingTime = Math.ceil(wordCount / wordsPerMinute);
    return readingTime;
  };

  const formatContent = (content: string) => {
    // Split content into paragraphs and format
    const paragraphs = content.split('\n\n').filter(p => p.trim());
    return paragraphs.map((paragraph, index) => {
      // Check if it's a heading (starts with #)
      if (paragraph.startsWith('#')) {
        const level = paragraph.match(/^#+/)?.[0].length || 1;
        const text = paragraph.replace(/^#+\s*/, '');
        const HeadingTag = `h${Math.min(level + 1, 6)}` as keyof JSX.IntrinsicElements;
        return (
          <HeadingTag 
            key={index} 
            className={`font-bold text-gray-900 mb-4 ${
              level === 1 ? 'text-2xl' : 
              level === 2 ? 'text-xl' : 
              level === 3 ? 'text-lg' : 'text-base'
            }`}
          >
            {text}
          </HeadingTag>
        );
      }
      
      // Check if it's a list item
      if (paragraph.startsWith('- ') || paragraph.startsWith('* ')) {
        const items = paragraph.split('\n').filter(item => item.trim());
        return (
          <ul key={index} className="list-disc list-inside mb-6 space-y-2 text-gray-700 leading-relaxed">
            {items.map((item, itemIndex) => (
              <li key={itemIndex} className="ml-4">
                {item.replace(/^[-*]\s*/, '')}
              </li>
            ))}
          </ul>
        );
      }
      
      // Regular paragraph
      return (
        <p key={index} className="text-gray-700 leading-relaxed mb-6 text-lg">
          {paragraph}
        </p>
      );
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="relative bg-gradient-to-r from-gray-50 to-gray-100 px-8 py-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span
                className={`${getCategoryColor(post.category)} px-4 py-2 rounded-full text-sm font-semibold shadow-sm`}
              >
                {post.category}
              </span>
              <span className="text-gray-400">•</span>
              <span className="text-gray-700 font-medium">{post.subcategory}</span>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors duration-200 p-2 hover:bg-gray-200 rounded-full"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-120px)]">
          <div className="px-8 py-8">
            {/* Title */}
            <h1 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
              {post.title}
            </h1>
            
            {/* Meta Information */}
            <div className="flex items-center gap-6 mb-8 text-gray-600 pb-6 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-gray-400" />
                <span className="font-medium">{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={18} className="text-gray-400" />
                <span>{getReadingTime(post.content)} min read</span>
              </div>
              <div className="flex items-center gap-2">
                <User size={18} className="text-gray-400" />
                <span>Learning Journal</span>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <p className="text-xl text-gray-700 leading-relaxed font-light italic border-l-4 border-blue-500 pl-6 py-2 bg-blue-50 rounded-r-lg">
                {post.description}
              </p>
            </div>

            {/* Content */}
            <div className="prose prose-lg max-w-none mb-10">
              <div className="text-gray-800">
                {formatContent(post.content)}
              </div>
            </div>

            {/* Tags */}
            <div className="pt-6 border-t border-gray-100">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
                Tags
              </h3>
              <div className="flex flex-wrap gap-3">
                {post.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 cursor-pointer"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;