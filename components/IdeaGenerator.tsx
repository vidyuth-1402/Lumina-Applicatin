import React, { useState, useEffect } from 'react';
import { generateIdeas } from '../services/geminiService';
import { StorageService } from '../services/storage.ts';
import { Idea, UserSettings, EnergyLevel } from '../types';
import { BulbIcon, LayersIcon, PlusIcon } from './Icons';

interface Props {
  onSelectIdea: (idea: Idea) => void;
}

const EnergyBadge = ({ level }: { level: EnergyLevel }) => {
    const colors = {
        [EnergyLevel.LOW]: 'bg-emerald-100 text-emerald-700 border-emerald-200',
        [EnergyLevel.MEDIUM]: 'bg-amber-100 text-amber-700 border-amber-200',
        [EnergyLevel.HIGH]: 'bg-rose-100 text-rose-700 border-rose-200',
    };
    return (
        <span className={`px-2 py-1 rounded-md text-[10px] font-bold border ${colors[level]} uppercase tracking-wide`}>
            {level}
        </span>
    );
};

const IdeaGenerator: React.FC<Props> = ({ onSelectIdea }) => {
  const [loading, setLoading] = useState(false);
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [settings, setSettings] = useState<UserSettings>({ niche: '', audience: '', tone: 'Professional' });
  const [hasFetched, setHasFetched] = useState(false);

  useEffect(() => {
    StorageService.getSettings().then(setSettings);
  }, []);

  const handleGenerate = async () => {
    if (!settings.niche) return;
    setLoading(true);
    // Save settings first
    await StorageService.saveSettings(settings);
    const newIdeas = await generateIdeas(settings);
    setIdeas(newIdeas);
    setLoading(false);
    setHasFetched(true);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Idea Lab</h1>
            <p className="text-slate-500 mt-2">AI-powered brainstorming engine optimized for your niche.</p>
        </div>
      </div>

      <div className="glass-card rounded-2xl p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Niche / Topic</label>
                <input
                    type="text"
                    value={settings.niche}
                    onChange={(e) => setSettings({ ...settings, niche: e.target.value })}
                    placeholder="e.g. Minimalist Design"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-brand-500 outline-none transition-all"
                />
            </div>
            <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Target Audience</label>
                <input
                    type="text"
                    value={settings.audience}
                    onChange={(e) => setSettings({ ...settings, audience: e.target.value })}
                    placeholder="e.g. Junior Developers"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-brand-500 outline-none transition-all"
                />
            </div>
            <div className="flex items-end">
                <button
                    onClick={handleGenerate}
                    disabled={loading || !settings.niche}
                    className="w-full bg-slate-900 text-white font-medium py-2.5 rounded-lg hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-slate-900/20 flex items-center justify-center gap-2"
                >
                    {loading ? (
                        <>
                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>
                            Processing...
                        </>
                    ) : (
                        <>
                            <BulbIcon className="w-4 h-4" />
                            Generate Concepts
                        </>
                    )}
                </button>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ideas.map((idea) => (
            <div 
                key={idea.id} 
                className="group bg-white rounded-xl border border-slate-200 p-6 hover:border-brand-500/50 hover:shadow-xl hover:shadow-brand-500/5 transition-all duration-300 relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                        onClick={() => onSelectIdea(idea)}
                        className="bg-brand-50 text-brand-600 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 hover:bg-brand-100"
                    >
                        Use Idea <LayersIcon className="w-3 h-3" />
                    </button>
                </div>

                <div className="flex items-center gap-2 mb-3">
                    <EnergyBadge level={idea.energyLevel} />
                    <span className="text-xs font-mono text-slate-400">{idea.format}</span>
                </div>
                
                <h3 className="text-lg font-bold text-slate-800 mb-2 pr-16">{idea.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{idea.description}</p>
            </div>
        ))}
      </div>
      
      {hasFetched && ideas.length === 0 && !loading && (
          <div className="text-center py-12 text-slate-400">
              <p>No ideas generated. Try adjusting your parameters.</p>
          </div>
      )}
    </div>
  );
};

export default IdeaGenerator;
