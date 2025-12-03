import React, { useState } from 'react';
import { Card } from './ui/Card';
import { AgentSkill } from '../types';
import { Bot, Code2, LineChart, FileText, ToggleLeft, ToggleRight, Search, Plus, Globe, Key, Database, LayoutTemplate, Wifi, AlertTriangle, X, Eye, EyeOff } from 'lucide-react';

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'skills' | 'integrations'>('skills');
  const [searchQuery, setSearchQuery] = useState('');
  const [skillToToggle, setSkillToToggle] = useState<AgentSkill | null>(null);
  
  const [skills, setSkills] = useState<AgentSkill[]>([
    { id: '1', name: 'Data Formatting', description: 'Standardize dates, currencies, and phone numbers automatically.', enabled: true, category: 'Core' },
    { id: '2', name: 'Sentiment Analysis', description: 'Detect tone and sentiment in customer feedback columns.', enabled: true, category: 'Analysis' },
    { id: '3', name: 'Python Code Gen', description: 'Generate Python scripts for complex ETL tasks.', enabled: false, category: 'Development' },
    { id: '4', name: 'Anomaly Detection', description: 'Flag outliers and suspicious data points in numerical datasets.', enabled: true, category: 'Analysis' },
    { id: '5', name: 'PII Redaction', description: 'Identify and mask personally identifiable information.', enabled: true, category: 'Security' },
    { id: '6', name: 'SQL Query Builder', description: 'Translate natural language questions into optimized SQL.', enabled: false, category: 'Development' },
    { id: '7', name: 'Data Profiling', description: 'Generate comprehensive statistical summaries and schema inference.', enabled: true, category: 'Analysis' },
    { id: '8', name: 'Interactive Visuals', description: 'Auto-generate interactive charts based on data patterns.', enabled: true, category: 'Visualization' },
  ]);

  const [integrations, setIntegrations] = useState([
    { id: '1', name: 'External CRM API', endpoint: 'https://api.crm.example.com/v1', status: 'connected' },
    { id: '2', name: 'Public Weather Data', endpoint: 'https://api.weather.gov', status: 'disconnected' },
  ]);

  const [isAddingIntegration, setIsAddingIntegration] = useState(false);
  const [newIntegration, setNewIntegration] = useState({ name: '', endpoint: '', key: '' });
  const [showApiKey, setShowApiKey] = useState(false);

  const confirmToggle = () => {
    if (skillToToggle) {
      setSkills(prev => prev.map(s => s.id === skillToToggle.id ? { ...s, enabled: !s.enabled } : s));
      setSkillToToggle(null);
    }
  };

  const filteredSkills = skills.filter(skill => 
    skill.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    skill.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddIntegration = () => {
    if (newIntegration.name && newIntegration.endpoint) {
      setIntegrations([...integrations, { id: Date.now().toString(), name: newIntegration.name, endpoint: newIntegration.endpoint, status: 'connected' }]);
      setNewIntegration({ name: '', endpoint: '', key: '' });
      setIsAddingIntegration(false);
      setShowApiKey(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Skills & Connectors</h2>
          <p className="text-zinc-400">Manage agent capabilities and external data connections.</p>
        </div>
        
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/5">
          <button 
            onClick={() => setActiveTab('skills')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'skills' ? 'bg-[#18181B] text-white shadow-sm' : 'text-zinc-400 hover:text-white'}`}
          >
            Agent Skills
          </button>
          <button 
            onClick={() => setActiveTab('integrations')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'integrations' ? 'bg-[#18181B] text-white shadow-sm' : 'text-zinc-400 hover:text-white'}`}
          >
            External Connectors
          </button>
        </div>
      </div>

      {activeTab === 'skills' && (
        <>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input 
              type="text" 
              placeholder="Search skills (e.g., 'visualization', 'python')..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#18181B] border border-white/5 rounded-xl py-3 pl-10 pr-4 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 transition-all"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSkills.map(skill => (
              <div key={skill.id} className={`group relative p-6 rounded-2xl border transition-all duration-300 ${skill.enabled ? 'bg-[#18181B] border-fuchsia-500/30 shadow-[0_0_20px_rgba(168,85,247,0.05)]' : 'bg-[#18181B]/50 border-white/5 opacity-70 hover:opacity-100'}`}>
                <div className="flex justify-between items-start mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border border-white/5 ${skill.enabled ? 'bg-fuchsia-500/10 text-fuchsia-400' : 'bg-white/5 text-zinc-500'}`}>
                    {skill.category === 'Core' ? <Bot className="w-5 h-5" /> : 
                     skill.category === 'Development' ? <Code2 className="w-5 h-5" /> :
                     skill.category === 'Security' ? <FileText className="w-5 h-5" /> :
                     skill.category === 'Visualization' ? <LayoutTemplate className="w-5 h-5" /> :
                     <LineChart className="w-5 h-5" />}
                  </div>
                  <button onClick={() => setSkillToToggle(skill)} className="text-zinc-400 hover:text-white transition-colors">
                    {skill.enabled ? <ToggleRight className="w-8 h-8 text-fuchsia-500" /> : <ToggleLeft className="w-8 h-8" />}
                  </button>
                </div>
                
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-white">{skill.name}</h3>
                    <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/5 text-zinc-400 border border-white/5">{skill.category}</span>
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed">{skill.description}</p>
                </div>

                {skill.enabled && (
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-fuchsia-500 to-purple-600 opacity-20 rounded-b-2xl"></div>
                )}
              </div>
            ))}
          </div>
          {filteredSkills.length === 0 && (
             <div className="text-center py-12 text-zinc-500">
               <p>No skills found matching "{searchQuery}"</p>
             </div>
          )}
        </>
      )}

      {activeTab === 'integrations' && (
        <div className="space-y-6">
          <Card className="!bg-[#18181B] !border-dashed !border-white/10 hover:!border-fuchsia-500/30 transition-colors group cursor-pointer" action={
            <button 
              onClick={() => {
                if (isAddingIntegration) {
                  // Clear state on cancel
                  setNewIntegration({ name: '', endpoint: '', key: '' });
                  setShowApiKey(false);
                }
                setIsAddingIntegration(!isAddingIntegration);
              }}
              className="bg-white text-black px-4 py-2 rounded-lg text-xs font-bold hover:bg-zinc-200 transition-colors"
            >
              {isAddingIntegration ? 'Cancel' : 'Add Connection'}
            </button>
          }>
            <div className="flex flex-col items-center justify-center py-6 text-center">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Globe className="w-6 h-6 text-zinc-400 group-hover:text-fuchsia-400 transition-colors" />
              </div>
              <h3 className="font-semibold text-white">Connect External API</h3>
              <p className="text-sm text-zinc-500 mt-1 max-w-sm">
                Allow the agent to fetch data from your own REST APIs or third-party tools.
              </p>

              {isAddingIntegration && (
                <div className="w-full max-w-md mt-6 space-y-3 text-left bg-zinc-900/50 p-6 rounded-xl border border-white/10">
                  <div>
                    <label className="text-xs font-medium text-zinc-400 block mb-1">Integration Name</label>
                    <input 
                      type="text" 
                      value={newIntegration.name}
                      onChange={(e) => setNewIntegration({...newIntegration, name: e.target.value})}
                      className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-fuchsia-500/50 focus:outline-none"
                      placeholder="My Custom API"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-zinc-400 block mb-1">Base Endpoint URL</label>
                    <input 
                      type="text" 
                      value={newIntegration.endpoint}
                      onChange={(e) => setNewIntegration({...newIntegration, endpoint: e.target.value})}
                      className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-fuchsia-500/50 focus:outline-none"
                      placeholder="https://api.myservice.com/v1"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-zinc-400 block mb-1">API Key (Optional)</label>
                    <div className="relative">
                      <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-zinc-500" />
                      <input 
                        type={showApiKey ? "text" : "password"} 
                        value={newIntegration.key}
                        onChange={(e) => setNewIntegration({...newIntegration, key: e.target.value})}
                        className="w-full bg-black/40 border border-white/10 rounded-lg pl-9 pr-10 py-2 text-sm text-white focus:border-fuchsia-500/50 focus:outline-none transition-colors"
                        placeholder="sk_..."
                      />
                      <button
                        type="button"
                        onClick={() => setShowApiKey(!showApiKey)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors px-2"
                      >
                        {showApiKey ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                  <button 
                    onClick={handleAddIntegration}
                    className="w-full bg-fuchsia-600 hover:bg-fuchsia-500 text-white py-2 rounded-lg text-sm font-semibold mt-2"
                  >
                    Save Connection
                  </button>
                </div>
              )}
            </div>
          </Card>

          <div className="grid grid-cols-1 gap-4">
            {integrations.map(integration => (
              <div key={integration.id} className="flex items-center justify-between p-4 bg-[#18181B] border border-white/5 rounded-xl">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                    <Wifi className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{integration.name}</h4>
                    <p className="text-xs text-zinc-500 font-mono">{integration.endpoint}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-full border ${
                    integration.status === 'connected' 
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                      : 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${integration.status === 'connected' ? 'bg-emerald-400' : 'bg-zinc-400'}`}></span>
                    {integration.status === 'connected' ? 'Active' : 'Disconnected'}
                  </span>
                  <button className="text-zinc-500 hover:text-white p-2">
                    <ToggleRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Confirmation Dialog Overlay */}
      {skillToToggle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#18181B] border border-white/10 rounded-2xl w-full max-w-md shadow-2xl p-6 relative animate-in zoom-in-95 duration-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center border border-white/5">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                 <h3 className="text-lg font-bold text-white">Confirm Action</h3>
                 <p className="text-xs text-zinc-400">This will change agent capabilities.</p>
              </div>
            </div>
            
            <p className="text-sm text-zinc-300 mb-6 leading-relaxed">
              Are you sure you want to <span className={skillToToggle.enabled ? "text-rose-400 font-bold" : "text-emerald-400 font-bold"}>{skillToToggle.enabled ? "disable" : "enable"}</span> the <span className="text-white font-semibold">{skillToToggle.name}</span> skill?
            </p>

            <div className="flex justify-end gap-3">
              <button 
                onClick={() => setSkillToToggle(null)}
                className="px-4 py-2 rounded-lg text-sm font-medium text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={confirmToggle}
                className={`px-4 py-2 rounded-lg text-sm font-bold text-white shadow-lg transition-all ${
                  skillToToggle.enabled 
                    ? 'bg-rose-600 hover:bg-rose-500 shadow-rose-500/20' 
                    : 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-500/20'
                }`}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
