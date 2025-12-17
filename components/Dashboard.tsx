import React, { useEffect, useState } from 'react';
import { StorageService } from '../services/storage.ts';
import { Post, Platform } from '../types';
import { ChartIcon, CalendarIcon, PlusIcon } from './Icons';

interface Props {
  onNavigate: (view: any) => void;
}

const MetricCard = ({ label, value, trend, sub }: { label: string, value: string | number, trend?: string, sub?: string }) => (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex justify-between items-start mb-4">
            <h3 className="text-slate-500 font-medium text-sm">{label}</h3>
            {trend && <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded text-xs font-bold">{trend}</span>}
        </div>
        <div className="text-3xl font-bold text-slate-900 mb-1">{value}</div>
        {sub && <div className="text-xs text-slate-400">{sub}</div>}
    </div>
);

const Dashboard: React.FC<Props> = ({ onNavigate }) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
        const data = await StorageService.getPosts();
        setPosts(data);
        setLoading(false);
    };
    loadData();
  }, []);

  const scheduledCount = posts.filter(p => p.status === 'Scheduled').length;
  const draftCount = posts.filter(p => p.status === 'Draft').length;

  // Simple projection mock
  const projectedReach = (posts.length * 1200).toLocaleString(); 

  return (
    <div className="space-y-8 animate-fade-in">
        <header className="flex justify-between items-center">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
                <p className="text-slate-500">Overview of your creative output.</p>
            </div>
            <button 
                onClick={() => onNavigate('IDEATION')}
                className="bg-brand-600 hover:bg-brand-700 text-white px-5 py-2.5 rounded-xl font-medium shadow-lg shadow-brand-500/20 flex items-center gap-2 transition-all"
            >
                <PlusIcon className="w-4 h-4" />
                New Campaign
            </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <MetricCard label="Scheduled" value={scheduledCount} sub="Posts in queue" />
            <MetricCard label="Drafts" value={draftCount} sub="Ideas incubating" />
            <MetricCard label="Est. Reach" value={projectedReach} trend="+12%" sub="Based on schedule" />
            <div className="bg-gradient-to-br from-violet-500 to-indigo-600 p-6 rounded-2xl text-white shadow-lg shadow-indigo-500/20">
                <div className="flex items-center gap-2 mb-4 opacity-80">
                    <ChartIcon className="w-4 h-4" />
                    <span className="text-sm font-medium">Health Score</span>
                </div>
                <div className="text-3xl font-bold mb-1">98/100</div>
                <div className="text-xs opacity-70">Optimal posting consistency detected.</div>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Activity */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
                <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <CalendarIcon className="w-5 h-5 text-slate-400" />
                    Upcoming Pipeline
                </h3>
                
                {loading ? (
                    <div className="h-40 flex items-center justify-center text-slate-400">Loading data...</div>
                ) : posts.length === 0 ? (
                    <div className="h-40 flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-100 rounded-xl">
                        <p>No content scheduled.</p>
                        <button onClick={() => onNavigate('IDEATION')} className="text-brand-600 text-sm font-bold mt-2 hover:underline">Start Ideating</button>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {posts.slice(0, 5).map(post => (
                            <div key={post.id} className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-xl transition-colors border border-transparent hover:border-slate-100">
                                <div className="flex items-center gap-4">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold 
                                        ${post.platform === Platform.INSTAGRAM ? 'bg-pink-100 text-pink-600' : 
                                          post.platform === Platform.LINKEDIN ? 'bg-blue-100 text-blue-600' :
                                          'bg-slate-100 text-slate-600'}`}>
                                        {post.platform[0]}
                                    </div>
                                    <div>
                                        <div className="font-semibold text-slate-800 text-sm">{post.title}</div>
                                        <div className="text-xs text-slate-500">{new Date(post.scheduledDate).toDateString()}</div>
                                    </div>
                                </div>
                                <span className={`px-2.5 py-1 rounded-full text-xs font-bold
                                    ${post.status === 'Published' ? 'bg-green-100 text-green-700' :
                                      post.status === 'Scheduled' ? 'bg-blue-100 text-blue-700' : 
                                      'bg-slate-100 text-slate-600'}`}>
                                    {post.status}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Platform Distribution (Mock Visual) */}
            <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
                <h3 className="font-bold text-slate-800 mb-6">Distribution</h3>
                <div className="space-y-4 mt-8">
                    {[
                        { l: 'Instagram', v: 45, c: 'bg-pink-500' }, 
                        { l: 'LinkedIn', v: 30, c: 'bg-blue-600' },
                        { l: 'Twitter', v: 25, c: 'bg-sky-500' }
                    ].map(item => (
                        <div key={item.l}>
                            <div className="flex justify-between text-xs font-medium text-slate-500 mb-1">
                                <span>{item.l}</span>
                                <span>{item.v}%</span>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-2">
                                <div className={`h-2 rounded-full ${item.c}`} style={{ width: `${item.v}%`}}></div>
                            </div>
                        </div>
                    ))}
                </div>
                
                <div className="mt-8 pt-6 border-t border-slate-100">
                    <p className="text-xs text-slate-400 text-center">
                        AI suggestion: Increase LinkedIn activity to improve B2B reach.
                    </p>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Dashboard;
