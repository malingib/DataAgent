import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { DataCleanup } from './components/DataCleanup';
import { ChatInterface } from './components/ChatInterface';
import { Settings } from './components/Settings';
import { Home } from './components/Home';
import { Skills } from './components/Skills';
import { AppView } from './types';

function App() {
  const [currentView, setCurrentView] = useState<AppView>(AppView.HOME);

  const renderView = () => {
    switch (currentView) {
      case AppView.HOME:
        return <Home onNavigate={setCurrentView} />;
      case AppView.DASHBOARD:
        return <Dashboard />;
      case AppView.CLEANUP:
        return <DataCleanup />;
      case AppView.CHAT:
        return <ChatInterface />;
      case AppView.SKILLS:
        return <Skills />;
      case AppView.SETTINGS:
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden font-sans text-white bg-[#0D0D0F]">
      <Sidebar currentView={currentView} onChangeView={setCurrentView} />
      
      <main className="flex-1 ml-64 h-full overflow-hidden flex flex-col relative bg-[#0D0D0F]">
        {/* Subtle background grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

        {/* Top Header */}
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 shrink-0 z-10 bg-[#0D0D0F]/80 backdrop-blur-md">
          <div className="flex items-center text-zinc-500 text-sm">
            <span>Organization</span>
            <span className="mx-2 text-zinc-700">/</span>
            <span className="font-medium text-zinc-300">My Workspace</span>
          </div>
          <div className="flex items-center gap-4">
             <div className="w-8 h-8 rounded-full bg-gradient-to-r from-fuchsia-600 to-purple-600 border border-white/10 text-white flex items-center justify-center font-bold text-xs shadow-lg shadow-purple-500/20">
              JD
             </div>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-8 relative z-10">
          <div className="max-w-7xl mx-auto h-full">
            {renderView()}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;