import React, { useEffect, useState } from 'react';
import { StorageService } from '../services/storage.ts';
import { Post, Platform } from '../types';
import { TrashIcon } from './Icons';

const CalendarView: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  const loadPosts = async () => {
      const data = await StorageService.getPosts();
      setPosts(data.sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime()));
      setLoading(false);
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const handleDelete = async (id: string) => {
      if (window.confirm("Delete this scheduled post?")) {
          await StorageService.deletePost(id);
          loadPosts();
      }
  };

  if (loading) return <div className="p-12 text-center text-slate-400">Syncing schedule...</div>;

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-3xl font-bold text-slate-900">Production Schedule</h1>
      
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {posts.length === 0 ? (
            <div className="p-12 text-center">
                <p className="text-slate-500">Your timeline is empty.</p>
            </div>
        ) : (
            <div className="divide-y divide-slate-100">
                {posts.map(post => (
                    <div key={post.id} className="p-6 flex items-start gap-4 hover:bg-slate-50 transition-colors group">
                        <div className="flex flex-col items-center min-w-[60px]">
                            <span className="text-xs font-bold text-slate-400 uppercase">{new Date(post.scheduledDate).toLocaleString('default', { month: 'short' })}</span>
                            <span className="text-2xl font-bold text-slate-800">{new Date(post.scheduledDate).getDate()}</span>
                        </div>
                        
                        <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                                <span className={`text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded
                                    ${post.platform === Platform.INSTAGRAM ? 'bg-pink-100 text-pink-700' : 
                                    post.platform === Platform.LINKEDIN ? 'bg-blue-100 text-blue-700' : 
                                    'bg-slate-200 text-slate-700'}`}>
                                    {post.platform}
                                </span>
                                <span className="text-xs text-slate-400">{post.status}</span>
                            </div>
                            <h3 className="font-semibold text-slate-900">{post.title}</h3>
                            <p className="text-sm text-slate-500 line-clamp-2 mt-1 font-mono opacity-80">{post.content.substring(0, 100)}...</p>
                        </div>

                        <button 
                            onClick={() => handleDelete(post.id)}
                            className="text-slate-300 hover:text-red-500 p-2 opacity-0 group-hover:opacity-100 transition-all"
                        >
                            <TrashIcon className="w-5 h-5" />
                        </button>
                    </div>
                ))}
            </div>
        )}
      </div>
    </div>
  );
};

export default CalendarView;
