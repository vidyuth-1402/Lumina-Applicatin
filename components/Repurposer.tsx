import React, { useState } from 'react';
import { repurposeContent } from '../services/geminiService';
import { StorageService } from '../services/storage.ts';
import { Idea, Platform, Post, ViewState } from '../types';
import { LayersIcon, CalendarIcon } from './Icons';

interface Props {
  idea: Idea | null;
  onDone: () => void;
  onNavigate: (view: ViewState) => void;
}

const Repurposer: React.FC<Props> = ({ idea, onDone, onNavigate }) => {
  const [platforms, setPlatforms] = useState<Platform[]>([Platform.LINKEDIN]);
  const [contentMap, setContentMap] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // If no idea is selected (user navigated directly), show placeholder
  if (!idea) {
      return (
          <div className="h-full flex flex-col items-center justify-center text-center p-12">
              <LayersIcon className="w-16 h-16 text-slate-200 mb-4" />
              <h2 className="text-xl font-bold text-slate-700">No Concept Selected</h2>
              <p className="text-slate-500 mb-6">Please start by generating or selecting an idea from the Idea Lab.</p>
              <button onClick={() => onNavigate(ViewState.IDEATION)} className="text-brand-600 font-bold hover:underline">Go to Idea Lab &rarr;</button>
          </div>
      );
  }

  const togglePlatform = (p: Platform) => {
    setPlatforms(prev => prev.includes(p) ? prev.filter(i => i !== p) : [...prev, p]);
  };

  const handleGenerate = async () => {
    setLoading(true);
    const result = await repurposeContent(idea, platforms);
    setContentMap(result);
    setLoading(false);
  };

  const handleSaveToCalendar = async () => {
      if (!contentMap) return;
      
      const promises = Object.keys(contentMap).map(key => {
          // Normalize platform key to Enum
          let plat = Platform.LINKEDIN;
          if (key === 'instagram') plat = Platform.INSTAGRAM;
          if (key === 'twitter') plat = Platform.TWITTER;
          if (key === 'tiktok') plat = Platform.TIKTOK;

          let body = "";
          if (contentMap[key].post) body = contentMap[key].post;
          if (contentMap[key].caption) body = contentMap[key].caption;
          if (contentMap[key].thread) body = contentMap[key].thread.join('\n\n');
          if (contentMap[key].script) body = `HOOK: ${contentMap[key].hook}\n\nSCRIPT: ${contentMap[key].script}`;

          const newPost: Post = {
              id: crypto.randomUUID(),
              ideaId: idea.id,
              title: `${plat}: ${idea.title.substring(0, 20)}...`,
              platform: plat,
              content: body,
              status: 'Draft',
              scheduledDate: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
              createdAt: Date.now(),
              updatedAt: Date.now()
          };
          
          return StorageService.savePost(newPost);
      });

      await Promise.all(promises);
      onDone(); // Clears selection
      onNavigate(ViewState.SCHEDULE);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in pb-20">
      <div className="flex justify-between items-center">
        <div>
            <h2 className="text-2xl font-bold text-slate-800">Content Studio</h2>
            <p className="text-slate-500 text-sm mt-1">Transforming: <span className="font-semibold text-brand-600">{idea.title}</span></p>
        </div>
      </div>

      {!contentMap ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
              <h3 className="font-medium text-slate-700 mb-4">Select Target Channels</h3>
              <div className="flex flex-wrap gap-3 mb-8">
                {Object.values(Platform).map(p => (
                    <button
                        key={p}
                        onClick={() => togglePlatform(p)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all border ${
                            platforms.includes(p) 
                            ? 'bg-brand-50 border-brand-200 text-brand-700' 
                            : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
                        }`}
                    >
                        {p}
                    </button>
                ))}
              </div>
              <button
                onClick={handleGenerate}
                disabled={loading || platforms.length === 0}
                className="w-full bg-slate-900 text-white py-3 rounded-xl font-medium hover:bg-slate-800 transition-all flex justify-center items-center gap-2"
              >
                  {loading ? 'AI is drafting content...' : 'Generate Drafts'}
              </button>
          </div>
      ) : (
          <div className="space-y-6">
              <div className="grid grid-cols-1 gap-6">
                  {Object.entries(contentMap).map(([key, val]: [string, any]) => (
                      <div key={key} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative group">
                          <div className="absolute top-4 right-4 text-xs font-bold uppercase text-slate-300">{key}</div>
                          <h4 className="font-bold capitalize mb-4 text-slate-800">{key} Draft</h4>
                          <div className="bg-slate-50 p-4 rounded-xl text-sm text-slate-600 whitespace-pre-wrap font-mono">
                              {val.post || val.caption || (val.thread ? val.thread.join('\n\n') : val.script)}
                          </div>
                      </div>
                  ))}
              </div>
              <div className="flex gap-4 sticky bottom-6 bg-white/80 backdrop-blur-md p-4 rounded-2xl border border-white/50 shadow-xl">
                  <button onClick={() => setContentMap(null)} className="flex-1 py-3 text-slate-500 font-medium hover:text-slate-800">Discard</button>
                  <button onClick={handleSaveToCalendar} className="flex-1 bg-brand-600 text-white rounded-xl font-bold shadow-lg shadow-brand-500/30 hover:bg-brand-700 transition-all">
                      Save All to Schedule
                  </button>
              </div>
          </div>
      )}
    </div>
  );
};

export default Repurposer;
