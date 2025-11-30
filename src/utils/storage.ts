import { BlogPost } from '../types/blog';

const STORAGE_KEY = 'blog-posts';

export const savePosts = (posts: BlogPost[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
};

export const loadPosts = (): BlogPost[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    const posts = JSON.parse(stored);
    return posts.map((post: any) => ({
      ...post,
      createdAt: new Date(post.createdAt)
    }));
  }
  return [];
};

export const addPost = (post: BlogPost): void => {
  const posts = loadPosts();
  posts.unshift(post);
  savePosts(posts);
};