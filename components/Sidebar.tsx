import React from 'react';
import { LayoutDashboard, Eraser, MessageSquareText, Settings, Database, Sparkles, Home, Cpu } from 'lucide-react';
import { AppView } from '../types';

interface SidebarProps {
  currentView: AppView;
  onChangeView: (view: AppView) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView }) => {
  const navItems = [
    { view: AppView.HOME, label: 'Overview', icon: Home },
    { view: AppView.DASHBOARD, label: 'Analytics', icon: LayoutDashboard },
    { view: AppView.CLEANUP, label: 'Data Cleanup', icon: Eraser },
    { view: AppView.CHAT, label: 'AI Agent', icon: MessageSquareText },
    { view: AppView.SKILLS, label: 'Skills & Tools', icon: Cpu },
    { view: AppView.SETTINGS, label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-[#121214] border-r border-white/5 text-zinc-400 flex flex-col h-full fixed left-0 top-0 bottom-0 z-20 transition-all duration-300">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-fuchsia-600 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
          <Sparkles className="text-white w-5 h-5" />
        </div>
        <h1 className="text-xl font-bold tracking-tight text-white">Data<span className="text-fuchsia-500">Agent</span></h1>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.view;
          return (
            <button
              key={item.view}
              onClick={() => onChangeView(item.view)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${
                isActive
                  ? 'bg-white/5 text-white shadow-inner'
                  : 'text-zinc-500 hover:bg-white/5 hover:text-zinc-200'
              }`}
            >
              <Icon className={`w-5 h-5 transition-colors ${isActive ? 'text-fuchsia-400' : 'text-zinc-600 group-hover:text-zinc-400'}`} />
              {item.label}
              {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-fuchsia-500 shadow-[0_0_8px_rgba(232,121,249,0.8)]"></div>}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/5">
        <div className="bg-[#18181B] rounded-xl p-4 border border-white/5">
          <div className="flex items-center gap-3 mb-2">
            <Database className="w-4 h-4 text-fuchsia-500" />
            <span className="text-xs font-semibold text-zinc-300">Token Usage</span>
          </div>
          <div className="w-full bg-zinc-800 rounded-full h-1.5 mb-2">
            <div className="bg-gradient-to-r from-fuchsia-500 to-purple-600 h-1.5 rounded-full w-3/4 shadow-[0_0_10px_rgba(168,85,247,0.4)]"></div>
          </div>
          <div className="flex justify-between text-[10px] text-zinc-500">
            <span>75K tokens</span>
            <span>100K limit</span>
          </div>
        </div>
      </div>
    </aside>
  );
};