import React, { useState } from 'react';
import { ViewState, Idea } from './types';
import { Layout } from './components/Layout';
import IdeaGenerator from './components/IdeaGenerator';
import Repurposer from './components/Repurposer';
import CalendarView from './components/CalendarView';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.DASHBOARD);
  const [selectedIdea, setSelectedIdea] = useState<Idea | null>(null);

  const handleSelectIdea = (idea: Idea) => {
    setSelectedIdea(idea);
    setView(ViewState.STUDIO);
  };

  const handleStudioDone = () => {
      setSelectedIdea(null);
  };

  return (
    <Layout currentView={view} onNavigate={setView}>
        {view === ViewState.DASHBOARD && (
            <Dashboard onNavigate={setView} />
        )}
        
        {view === ViewState.IDEATION && (
            <IdeaGenerator onSelectIdea={handleSelectIdea} />
        )}

        {view === ViewState.STUDIO && (
            <Repurposer 
                idea={selectedIdea} 
                onDone={handleStudioDone}
                onNavigate={setView}
            />
        )}

        {view === ViewState.SCHEDULE && (
            <CalendarView />
        )}

        {/* Global Styles for Animations */}
        <style>{`
            @keyframes fade-in {
                from { opacity: 0; transform: translateY(10px); }
                to { opacity: 1; transform: translateY(0); }
            }
            .animate-fade-in {
                animation: fade-in 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            }
        `}</style>
    </Layout>
  );
};

export default App;
