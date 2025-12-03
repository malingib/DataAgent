import React from 'react';
import { ArrowRight, Bot, Zap, Shield, Database } from 'lucide-react';
import { AppView } from '../types';

interface HomeProps {
  onNavigate: (view: AppView) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="relative min-h-full flex flex-col items-center justify-center animate-in fade-in zoom-in duration-700">
      {/* Background Ambience */}
      <div className="absolute top-[-20%] left-[20%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[128px] pointer-events-none mix-blend-screen"></div>
      <div className="absolute bottom-[-20%] right-[20%] w-[500px] h-[500px] bg-fuchsia-600/10 rounded-full blur-[128px] pointer-events-none mix-blend-screen"></div>

      <div className="max-w-4xl mx-auto text-center z-10 space-y-8 p-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-fuchsia-300 mb-4 backdrop-blur-md">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-fuchsia-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-fuchsia-500"></span>
          </span>
          Gemini 2.5 Flash Model Enabled
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight">
          Intelligent Data <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-purple-400 to-indigo-400 drop-shadow-sm">
            Orchestration
          </span>
        </h1>
        
        <p className="text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          Transform chaotic datasets into actionable insights with an autonomous AI agent. Clean, analyze, and visualize in seconds.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button 
            onClick={() => onNavigate(AppView.CHAT)}
            className="px-8 py-4 bg-white text-black rounded-xl font-bold text-base hover:bg-zinc-200 transition-colors flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
          >
            Start Conversation <Bot className="w-5 h-5" />
          </button>
          <button 
            onClick={() => onNavigate(AppView.DASHBOARD)}
            className="px-8 py-4 bg-white/5 border border-white/10 text-white rounded-xl font-semibold text-base hover:bg-white/10 transition-colors flex items-center gap-2 backdrop-blur-sm"
          >
            View Dashboard <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-16 text-left">
          {[
            { icon: Zap, title: "Real-time Cleanup", desc: "Process thousands of rows instantly with Gemini Flash." },
            { icon: Database, title: "Smart Connectors", desc: "Integrate with PostgreSQL, Drive, and Slack seamlessly." },
            { icon: Shield, title: "Privacy First", desc: "Enterprise-grade encryption and PII redaction." }
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors backdrop-blur-sm">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center border border-white/5 mb-4">
                <item.icon className="w-5 h-5 text-fuchsia-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-zinc-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};