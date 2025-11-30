const STORAGE_KEY = 'blog-posts';

export const savePosts = (posts) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
};

export const loadPosts = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    const posts = JSON.parse(stored);
    return posts.map((post) => ({
      ...post,
      createdAt: new Date(post.createdAt)
    }));
  }
  return [];
};

export const addPost = (post) => {
  const posts = loadPosts();
  posts.unshift(post);
  savePosts(posts);
};