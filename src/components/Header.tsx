import React from 'react';
import { Plus } from 'lucide-react';

interface HeaderProps {
  onAddPost: () => void;
}

const Header: React.FC<HeaderProps> = ({ onAddPost }) => {
  return (
    <header className="flex justify-between items-center mb-8 pb-6 border-b border-gray-200">
      <h1 className="text-3xl font-bold text-teal-600">My Learning Blog</h1>
      <button
        onClick={onAddPost}
        className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors duration-200"
      >
        <Plus size={20} />
        Add New Post
      </button>
    </header>
  );
};

export default Header;