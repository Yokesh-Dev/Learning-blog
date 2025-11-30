import React from 'react';
import { BlogPost } from '../types/blog';
import PostCard from './PostCard';

interface PostGridProps {
  posts: BlogPost[];
  onPostClick: (post: BlogPost) => void;
}

const PostGrid: React.FC<PostGridProps> = ({ posts, onPostClick }) => {
  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No posts found matching your criteria.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onClick={() => onPostClick(post)}
        />
      ))}
    </div>
  );
};

export default PostGrid;