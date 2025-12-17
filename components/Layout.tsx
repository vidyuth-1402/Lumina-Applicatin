import React from 'react';
import { ViewState } from '../types';
import { DashboardIcon, BulbIcon, LayersIcon, CalendarIcon, LogoIcon } from './Icons';

interface Props {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  children: React.ReactNode;
}

const NavItem = ({ 
    active, 
    onClick, 
    icon: Icon, 
    label 
}: { 
    active: boolean; 
    onClick: () => void; 
    icon: any; 
    label: string 
}) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
            active 
            ? 'bg-brand-50 text-brand-600 shadow-sm' 
            : 'text-slate-500 hover:bg-white hover:text-slate-900'
        }`}
    >
        <Icon className={`w-5 h-5 ${active ? 'text-brand-600' : 'text-slate-400 group-hover:text-slate-900'}`} />
        <span className="font-medium text-sm">{label}</span>
        {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-600" />}
    </button>
);

export const Layout: React.FC<Props> = ({ currentView, onNavigate, children }) => {
  return (
    <div className="flex min-h-screen bg-[#F3F4F6] overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 flex-shrink-0 bg-[#F9FAFB] border-r border-slate-200 p-6 flex flex-col z-20">
            <div className="flex items-center gap-3 mb-10 px-2">
                <div className="w-8 h-8 bg-gradient-to-tr from-brand-600 to-accent-500 rounded-lg flex items-center justify-center text-white shadow-lg shadow-brand-500/20">
                    <LogoIcon className="w-5 h-5" />
                </div>
                <span className="font-bold text-xl text-slate-900 tracking-tight">Lumina</span>
            </div>

            <nav className="space-y-2 flex-1">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-4 mb-2">Workspace</div>
                <NavItem 
                    active={currentView === ViewState.DASHBOARD} 
                    onClick={() => onNavigate(ViewState.DASHBOARD)} 
                    icon={DashboardIcon} 
                    label="Overview" 
                />
                <NavItem 
                    active={currentView === ViewState.IDEATION} 
                    onClick={() => onNavigate(ViewState.IDEATION)} 
                    icon={BulbIcon} 
                    label="Idea Lab" 
                />
                <NavItem 
                    active={currentView === ViewState.STUDIO} 
                    onClick={() => onNavigate(ViewState.STUDIO)} 
                    icon={LayersIcon} 
                    label="Content Studio" 
                />
                <NavItem 
                    active={currentView === ViewState.SCHEDULE} 
                    onClick={() => onNavigate(ViewState.SCHEDULE)} 
                    icon={CalendarIcon} 
                    label="Schedule" 
                />
            </nav>

            <div className="mt-auto">
                <div className="bg-brand-900 p-4 rounded-xl text-white relative overflow-hidden group cursor-pointer">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-brand-700 rounded-full blur-2xl -mr-10 -mt-10 transition-all group-hover:bg-accent-600"></div>
                    <p className="relative z-10 text-xs font-medium text-brand-200 mb-1">Status</p>
                    <p className="relative z-10 text-sm font-semibold">Online Mode</p>
                    <div className="flex items-center gap-2 mt-3 relative z-10">
                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                        <span className="text-xs text-brand-100">System Active</span>
                    </div>
                </div>
            </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto relative">
            {/* Header Background Gradient */}
            <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-white to-transparent pointer-events-none" />
            
            <div className="max-w-6xl mx-auto p-8 relative z-10">
                {children}
            </div>
        </main>
    </div>
  );
};
