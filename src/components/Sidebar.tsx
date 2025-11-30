import React from 'react';
import { CATEGORIES } from '../types/blog';

interface SidebarProps {
  selectedCategory: string;
  selectedSubcategory: string;
  onCategoryChange: (category: string, subcategory: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  selectedCategory, 
  selectedSubcategory, 
  onCategoryChange 
}) => {
  return (
    <div className="w-64 flex-shrink-0">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <button
          onClick={() => onCategoryChange('all', '')}
          className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-colors duration-200 mb-4 ${
            selectedCategory === 'all'
              ? 'bg-teal-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          All Posts
        </button>

        <div className="space-y-4">
          {CATEGORIES.map((category) => (
            <div key={category.id}>
              <button
                onClick={() => onCategoryChange(category.name, '')}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-colors duration-200 ${
                  selectedCategory === category.name && !selectedSubcategory
                    ? 'bg-teal-100 text-teal-800'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category.name}
              </button>
              
              <div className="ml-4 mt-2 space-y-1">
                {category.subcategories.map((subcategory) => (
                  <button
                    key={subcategory}
                    onClick={() => onCategoryChange(category.name, subcategory)}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors duration-200 ${
                      selectedCategory === category.name && selectedSubcategory === subcategory
                        ? 'bg-teal-100 text-teal-800'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {subcategory}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;