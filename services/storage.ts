import { Post, Idea, UserSettings } from '../types';

/**
 * STORAGE SERVICE (The Backend Simulation)
 * 
 * In a real production app, these functions would be API calls 
 * to a Node.js/Express server connecting to PostgreSQL or MongoDB.
 * 
 * We use async/await here to mimic the latency and promise-based 
 * nature of real backend requests.
 */

const KEYS = {
  POSTS: 'lumina_posts',
  IDEAS: 'lumina_ideas',
  SETTINGS: 'lumina_settings',
};

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const StorageService = {
  // --- Posts (CRUD) ---
  
  async getPosts(): Promise<Post[]> {
    await delay(100); // Simulate network latency
    const data = localStorage.getItem(KEYS.POSTS);
    return data ? JSON.parse(data) : [];
  },

  async savePost(post: Post): Promise<Post> {
    await delay(200);
    const posts = await this.getPosts();
    const existingIndex = posts.findIndex(p => p.id === post.id);
    
    if (existingIndex >= 0) {
      posts[existingIndex] = { ...post, updatedAt: Date.now() };
    } else {
      posts.push({ ...post, createdAt: Date.now(), updatedAt: Date.now() });
    }
    
    localStorage.setItem(KEYS.POSTS, JSON.stringify(posts));
    return post;
  },

  async deletePost(id: string): Promise<void> {
    await delay(150);
    const posts = await this.getPosts();
    const filtered = posts.filter(p => p.id !== id);
    localStorage.setItem(KEYS.POSTS, JSON.stringify(filtered));
  },

  // --- Ideas ---

  async saveIdea(idea: Idea): Promise<Idea> {
    await delay(100);
    const ideas = await this.getIdeas();
    ideas.push(idea);
    localStorage.setItem(KEYS.IDEAS, JSON.stringify(ideas));
    return idea;
  },

  async getIdeas(): Promise<Idea[]> {
    const data = localStorage.getItem(KEYS.IDEAS);
    return data ? JSON.parse(data) : [];
  },

  // --- Settings ---

  async getSettings(): Promise<UserSettings> {
    const data = localStorage.getItem(KEYS.SETTINGS);
    return data ? JSON.parse(data) : { niche: '', audience: '', tone: 'Professional' };
  },

  async saveSettings(settings: UserSettings): Promise<UserSettings> {
    await delay(300);
    localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
    return settings;
  }
};
