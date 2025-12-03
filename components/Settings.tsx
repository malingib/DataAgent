import React, { useState } from 'react';
import { Card } from './ui/Card';
import { Plug, Shield, Bell, Check, Zap, Key, Database } from 'lucide-react';

export const Settings: React.FC = () => {
  const [integrations, setIntegrations] = useState([
    { id: 'slack', name: 'Slack Notifications', connected: true, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/slack/slack-original.svg' },
    { id: 'drive', name: 'Google Drive', connected: false, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg' },
    { id: 'postgres', name: 'PostgreSQL DB', connected: true, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
  ]);

  const toggleIntegration = (id: string) => {
    setIntegrations(prev => prev.map(int => int.id === id ? { ...int, connected: !int.connected } : int));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">Settings</h2>
          <p className="text-zinc-400">Manage agent configurations and global preferences.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          
          <Card title="API Configuration" description="Manage access keys for global services used by the agent.">
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-zinc-400">Default Model</label>
                  <select className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:border-fuchsia-500/50 focus:outline-none appearance-none">
                    <option>Gemini 2.5 Flash</option>
                    <option>Gemini 2.5 Pro (Coming Soon)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-zinc-400">Environment</label>
                  <select className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:border-fuchsia-500/50 focus:outline-none appearance-none">
                    <option>Production</option>
                    <option>Development</option>
                    <option>Sandbox</option>
                  </select>
                </div>
              </div>
              
              <div className="pt-2">
                 <label className="text-xs font-medium text-zinc-400 mb-2 block">Custom API Gateway (Optional)</label>
                 <div className="flex gap-3">
                   <div className="relative flex-1">
                      <Database className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                      <input 
                        type="text" 
                        placeholder="https://api.yourdomain.com/v1" 
                        className="w-full pl-10 bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:border-fuchsia-500/50 focus:outline-none"
                      />
                   </div>
                   <button className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-sm font-medium transition-colors">Test</button>
                 </div>
              </div>
            </div>
          </Card>

          <Card title="Connected Accounts" description="Manage authorization for third-party platforms.">
            <div className="space-y-4">
              {integrations.map(tool => (
                <div key={tool.id} className="flex items-center justify-between p-4 border border-white/5 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                  <div className="flex items-center gap-4">
                    <img src={tool.icon} alt={tool.name} className="w-8 h-8" />
                    <span className="font-medium text-zinc-200">{tool.name}</span>
                  </div>
                  <button
                    onClick={() => toggleIntegration(tool.id)}
                    className={`px-4 py-2 text-xs font-bold rounded-lg transition-all border ${
                      tool.connected 
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20' 
                        : 'bg-transparent text-zinc-400 border-zinc-700 hover:border-zinc-500 hover:text-zinc-200'
                    }`}
                  >
                    {tool.connected ? 'Connected' : 'Connect'}
                  </button>
                </div>
              ))}
              <div className="p-4 border border-dashed border-white/10 rounded-xl text-center">
                 <p className="text-sm text-zinc-500 mb-2">Need to connect a custom API?</p>
                 <button className="text-fuchsia-400 text-sm font-medium hover:text-fuchsia-300">Go to Skills & Connectors &rarr;</button>
              </div>
            </div>
          </Card>

          <Card title="General Preferences">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-indigo-500/20 p-2.5 rounded-xl"><Bell className="w-5 h-5 text-indigo-400"/></div>
                  <div>
                    <p className="font-medium text-zinc-200 text-sm">Email Notifications</p>
                    <p className="text-xs text-zinc-500">Receive weekly summaries of data health.</p>
                  </div>
                </div>
                <div className="relative inline-flex h-6 w-11 items-center rounded-full bg-fuchsia-600 shadow-[0_0_10px_rgba(192,38,211,0.4)] cursor-pointer">
                   <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition"/>
                </div>
              </div>
               <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-emerald-500/20 p-2.5 rounded-xl"><Shield className="w-5 h-5 text-emerald-400"/></div>
                  <div>
                    <p className="font-medium text-zinc-200 text-sm">Data Privacy Mode</p>
                    <p className="text-xs text-zinc-500">Anonymize sensitive fields before AI processing.</p>
                  </div>
                </div>
                <div className="relative inline-flex h-6 w-11 items-center rounded-full bg-zinc-700 cursor-pointer">
                   <span className="translate-x-1 inline-block h-4 w-4 transform rounded-full bg-white transition"/>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-fuchsia-900/50 to-purple-900/50 border border-fuchsia-500/20 rounded-2xl p-6 text-white shadow-2xl relative overflow-hidden">
             {/* Decorative glow */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-fuchsia-500/30 rounded-full blur-3xl"></div>
            
            <div className="flex items-center gap-2 mb-2 relative z-10">
              <Zap className="w-5 h-5 text-yellow-300 fill-current" />
              <h3 className="font-bold text-lg">Pro Plan</h3>
            </div>
            
            <p className="text-fuchsia-200/80 text-sm mb-6 relative z-10">Upgrade to handle larger datasets and unlock API access.</p>
            <ul className="space-y-3 mb-8 relative z-10">
              {[
                "Unlimited AI tokens",
                "Advanced Python Scripting",
                "Priority Support",
                "Custom API Integrations"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-zinc-200">
                  <div className="w-5 h-5 rounded-full bg-fuchsia-500/20 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-fuchsia-300" />
                  </div>
                   {item}
                </li>
              ))}
            </ul>
            <button className="w-full bg-white text-black py-3 rounded-xl text-sm font-bold hover:bg-zinc-200 transition-colors shadow-lg relative z-10">
              Upgrade Now
            </button>
          </div>
          
          <div className="bg-[#18181B] border border-white/5 rounded-2xl p-6">
            <h3 className="font-semibold text-white mb-4">Storage Usage</h3>
            <div className="space-y-4">
               <div>
                 <div className="flex justify-between text-xs mb-1 text-zinc-400">
                   <span>Database</span>
                   <span>4.2 GB / 10 GB</span>
                 </div>
                 <div className="w-full bg-zinc-800 rounded-full h-1.5">
                    <div className="bg-emerald-500 h-1.5 rounded-full w-[42%]"></div>
                 </div>
               </div>
               <div>
                 <div className="flex justify-between text-xs mb-1 text-zinc-400">
                   <span>File Assets</span>
                   <span>1.8 GB / 5 GB</span>
                 </div>
                 <div className="w-full bg-zinc-800 rounded-full h-1.5">
                    <div className="bg-blue-500 h-1.5 rounded-full w-[36%]"></div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};