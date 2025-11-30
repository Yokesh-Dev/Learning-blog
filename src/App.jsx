import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import SearchBar from './components/SearchBar';
import PostGrid from './components/PostGrid';
import PostForm from './components/PostForm';
import PostDetail from './components/PostDetail';
import { loadPosts, addPost } from './utils/storage';
import { mockPosts } from './utils/mockData';

function App() {
  const [posts, setPosts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSubcategory, setSelectedSubcategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [isPostFormOpen, setIsPostFormOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    const storedPosts = loadPosts();
    if (storedPosts.length === 0) {
      // Initialize with mock data if no posts exist
      mockPosts.forEach(post => addPost(post));
      setPosts(mockPosts);
    } else {
      setPosts(storedPosts);
    }
  }, []);

  const filteredPosts = useMemo(() => {
    let filtered = posts;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(post => post.category === selectedCategory);
    }

    // Filter by subcategory
    if (selectedSubcategory) {
      filtered = filtered.filter(post => post.subcategory === selectedSubcategory);
    }

    // Filter by search term
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(post =>
        post.title.toLowerCase().includes(term) ||
        post.description.toLowerCase().includes(term) ||
        post.tags.some(tag => tag.toLowerCase().includes(term))
      );
    }

    return filtered.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }, [posts, selectedCategory, selectedSubcategory, searchTerm]);

  const handleCategoryChange = (category, subcategory) => {
    setSelectedCategory(category);
    setSelectedSubcategory(subcategory);
  };

  const handleAddPost = (postData) => {
    const newPost = {
      ...postData,
      id: Date.now().toString(),
      createdAt: new Date()
    };
    
    addPost(newPost);
    setPosts(prev => [newPost, ...prev]);
  };

  const handlePostClick = (post) => {
    setSelectedPost(post);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Header onAddPost={() => setIsPostFormOpen(true)} />
        
        <div className="flex gap-8">
          <Sidebar
            selectedCategory={selectedCategory}
            selectedSubcategory={selectedSubcategory}
            onCategoryChange={handleCategoryChange}
          />
          
          <div className="flex-1">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {selectedCategory === 'all' ? 'All Posts' : 
                 selectedSubcategory || selectedCategory}
              </h2>
              <SearchBar
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
              />
            </div>
            
            <PostGrid
              posts={filteredPosts}
              onPostClick={handlePostClick}
            />
          </div>
        </div>
      </div>

      <PostForm
        isOpen={isPostFormOpen}
        onClose={() => setIsPostFormOpen(false)}
        onSubmit={handleAddPost}
      />

      <PostDetail
        post={selectedPost}
        isOpen={!!selectedPost}
        onClose={() => setSelectedPost(null)}
      />
    </div>
  );
}

export default App;