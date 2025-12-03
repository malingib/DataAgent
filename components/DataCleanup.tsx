import React, { useState, useRef } from 'react';
import { Card } from './ui/Card';
import { Modal } from './ui/Modal';
import { cleanDataAgent, profileDataAgent } from '../services/geminiService';
import { CleanupResult } from '../types';
import { Play, RotateCcw, Copy, Check, ArrowRight, Wand2, Upload, Download, FileBarChart, X, Share2, Users, MessageSquare, Settings2, FileJson, Database, FileText, ChevronRight, Filter } from 'lucide-react';

interface Comment {
  id: string;
  user: string;
  text: string;
  date: Date;
}

export const DataCleanup: React.FC = () => {
  const [inputData, setInputData] = useState<string>('[\n  {"name": "John Doe", "email": "john@example", "joined": "2023/01/01"},\n  {"name": "JANE Smith", "email": "jane.smith@test.co", "joined": "Jan 2nd 2023"},\n  {"name": "John Doe", "email": "john@example", "joined": "2023-01-01"}\n]');
  const [instructions, setInstructions] = useState<string>('');
  const [result, setResult] = useState<CleanupResult | null>(null);
  const [profileResult, setProfileResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [profiling, setProfiling] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // New State for Advanced Features
  const [smartFilters, setSmartFilters] = useState({
    duplicates: true,
    missing: false,
    format: true,
    outliers: false
  });
  const [showExportModal, setShowExportModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState<Comment[]>([
    { id: '1', user: 'Alex (Analyst)', text: 'Please ensure dates are in ISO 8601 before export.', date: new Date(Date.now() - 86400000) }
  ]);
  const [newComment, setNewComment] = useState('');
  const [exportConfig, setExportConfig] = useState({ format: 'csv', encoding: 'utf-8', template: 'standard' });
  const [inviteEmail, setInviteEmail] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleClean = async () => {
    if (!inputData.trim()) return;
    setLoading(true);
    
    // Construct prompt from smart filters
    let autoInstructions = [];
    if (smartFilters.duplicates) autoInstructions.push("Remove exact duplicate rows.");
    if (smartFilters.missing) autoInstructions.push("Fill missing values with 'N/A' or appropriate defaults.");
    if (smartFilters.format) autoInstructions.push("Standardize formats (dates to ISO, emails to lowercase).");
    if (smartFilters.outliers) autoInstructions.push("Identify and flag outliers.");
    
    const combinedInstructions = `${autoInstructions.join(' ')} ${instructions}`;

    try {
      const cleanResult = await cleanDataAgent(inputData, combinedInstructions);
      setResult(cleanResult);
    } catch (error) {
      console.error(error);
      // Fallback handled in service, but we can show toast here
    } finally {
      setLoading(false);
    }
  };

  const handleProfile = async () => {
    if (!inputData.trim()) return;
    setProfiling(true);
    setProfileResult(null);
    try {
      const result = await profileDataAgent(inputData);
      setProfileResult(result);
    } catch (error) {
      setProfileResult("Could not profile data.");
    } finally {
      setProfiling(false);
    }
  };

  const copyToClipboard = () => {
    if (!result?.cleaned) return;
    navigator.clipboard.writeText(result.cleaned);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setInputData(event.target.result as string);
      }
    };
    reader.readAsText(file);
  };

  const handleAddComment = () => {
    if (newComment.trim()) {
      setComments([...comments, { id: Date.now().toString(), user: 'You', text: newComment, date: new Date() }]);
      setNewComment('');
    }
  };

  const handleExportSubmit = () => {
    if (!result?.cleaned) return;
    const blob = new Blob([result.cleaned], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cleaned_data.${exportConfig.format}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setShowExportModal(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 h-full flex flex-col relative">
      <div className="flex justify-between items-center shrink-0">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Wand2 className="w-6 h-6 text-fuchsia-500" />
            AI Data Cleanup
          </h2>
          <p className="text-zinc-400">Intelligently format, deduplicate, and standardize your raw data snippets.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowShareModal(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-sm font-medium text-white transition-colors border border-white/5"
          >
            <Share2 className="w-4 h-4" /> Share
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 min-h-0">
        {/* Input Column */}
        <div className="flex flex-col gap-4 h-full relative">
          <Card className="flex-1 flex flex-col h-full !p-0 border-zinc-800">
            <div className="px-4 py-3 border-b border-white/5 bg-zinc-900/50 flex justify-between items-center">
              <span className="font-semibold text-zinc-300 text-sm">Input Raw Data</span>
              <div className="flex items-center gap-2">
                 <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept=".csv,.json,.txt" 
                  onChange={handleFileUpload}
                />
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-medium text-zinc-300 transition-colors border border-white/5"
                >
                  <Upload className="w-3.5 h-3.5" /> Import
                </button>
                <button 
                  onClick={handleProfile}
                  disabled={profiling || !inputData.trim()}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 text-xs font-medium text-indigo-300 transition-colors border border-indigo-500/20 disabled:opacity-50"
                >
                  {profiling ? <div className="w-3.5 h-3.5 border-2 border-indigo-400/30 border-t-indigo-400 rounded-full animate-spin" /> : <FileBarChart className="w-3.5 h-3.5" />}
                  Profile Data
                </button>
              </div>
            </div>
            <textarea
              className="flex-1 w-full p-4 resize-none focus:outline-none focus:ring-0 font-mono text-sm text-zinc-300 leading-relaxed bg-transparent"
              placeholder="Paste your messy JSON or CSV here, or import a file..."
              value={inputData}
              onChange={(e) => setInputData(e.target.value)}
              spellCheck={false}
            />
             
             {/* Profiling Overlay */}
             {profileResult && (
               <div className="absolute inset-x-4 top-14 bottom-4 bg-[#18181B] border border-white/10 rounded-xl shadow-2xl flex flex-col z-20 animate-in slide-in-from-bottom-5 duration-300">
                 <div className="px-4 py-3 border-b border-white/5 flex justify-between items-center bg-zinc-900/50 rounded-t-xl">
                   <h3 className="font-semibold text-indigo-400 text-sm flex items-center gap-2"><FileBarChart className="w-4 h-4"/> Data Profile Report</h3>
                   <button onClick={() => setProfileResult(null)} className="text-zinc-500 hover:text-white"><X className="w-4 h-4" /></button>
                 </div>
                 <div className="flex-1 overflow-auto p-6 font-medium text-zinc-300 text-sm leading-relaxed prose prose-invert max-w-none">
                    <pre className="whitespace-pre-wrap font-sans">{profileResult}</pre>
                 </div>
               </div>
             )}
          </Card>
          
          {/* Smart Cleaning Filters */}
          <div className="shrink-0 bg-[#18181B] border border-white/5 rounded-2xl p-4 shadow-lg space-y-3">
             <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-white flex items-center gap-2">
                   <Filter className="w-4 h-4 text-fuchsia-500" /> Smart Clean
                </label>
             </div>
             <div className="grid grid-cols-2 gap-2 mb-2">
                {[
                   { id: 'duplicates', label: 'Remove Duplicates' },
                   { id: 'format', label: 'Fix Formatting' },
                   { id: 'missing', label: 'Fill Missing Values' },
                   { id: 'outliers', label: 'Flag Outliers' }
                ].map((filter: any) => (
                   <div key={filter.id} 
                        onClick={() => setSmartFilters({...smartFilters, [filter.id]: !smartFilters[filter.id as keyof typeof smartFilters]})}
                        className={`cursor-pointer px-3 py-2 rounded-lg text-xs font-medium border transition-all flex items-center gap-2 ${smartFilters[filter.id as keyof typeof smartFilters] ? 'bg-fuchsia-500/10 text-fuchsia-300 border-fuchsia-500/20' : 'bg-zinc-800/50 text-zinc-500 border-zinc-700 hover:bg-zinc-800'}`}>
                      <div className={`w-3 h-3 rounded-sm border ${smartFilters[filter.id as keyof typeof smartFilters] ? 'bg-fuchsia-500 border-fuchsia-500' : 'border-zinc-500'}`}>
                         {smartFilters[filter.id as keyof typeof smartFilters] && <Check className="w-3 h-3 text-white" />}
                      </div>
                      {filter.label}
                   </div>
                ))}
             </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  className="flex-1 bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 transition-all"
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="Additional instructions (e.g., 'Normalize currency columns')..."
                />
                <button
                  onClick={handleClean}
                  disabled={loading}
                  className="bg-fuchsia-600 hover:bg-fuchsia-500 text-white px-6 py-3 rounded-xl text-sm font-bold flex items-center gap-2 disabled:opacity-70 transition-all shadow-[0_0_15px_rgba(232,121,249,0.3)]"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Run
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      Run
                    </>
                  )}
                </button>
              </div>
          </div>
        </div>

        {/* Output Column */}
        <div className="flex flex-col gap-4 h-full relative">
          <Card className={`flex-1 flex flex-col h-full !p-0 transition-all ${result?.cleaned ? 'border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.1)]' : 'border-zinc-800'}`}>
             <div className="px-4 py-3 border-b border-white/5 bg-zinc-900/50 flex justify-between items-center">
              <span className={`font-semibold text-sm ${result?.cleaned ? 'text-emerald-400' : 'text-zinc-300'}`}>
                {result?.cleaned ? `Cleaned Output (Score: ${result.qualityScore})` : 'Cleaned Output'}
              </span>
              <div className="flex gap-2">
                {result?.cleaned && (
                  <>
                    <button 
                       onClick={() => setShowComments(!showComments)}
                       className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${showComments ? 'bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/20' : 'bg-white/5 text-zinc-400 border-white/5 hover:text-white'}`}
                    >
                      <MessageSquare className="w-3.5 h-3.5" /> 
                      <span className="hidden sm:inline">Comments</span>
                      {comments.length > 0 && <span className="ml-1 px-1.5 py-0.5 rounded-full bg-zinc-800 text-[10px]">{comments.length}</span>}
                    </button>
                    <button 
                      onClick={() => setShowExportModal(true)}
                      className="text-zinc-400 hover:text-emerald-300 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 text-xs font-medium transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" /> Export
                    </button>
                    <button 
                      onClick={copyToClipboard}
                      className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 text-xs font-medium transition-colors"
                    >
                      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </>
                )}
              </div>
            </div>
            <div className="flex-1 relative bg-transparent flex">
              <div className={`flex-1 relative ${showComments ? 'w-2/3' : 'w-full'}`}>
                {result?.cleaned ? (
                  <div className="absolute inset-0 flex flex-col">
                     {/* Changes Log Section */}
                     {result.changes && result.changes.length > 0 && (
                       <div className="bg-emerald-900/10 border-b border-emerald-500/10 p-4 shrink-0">
                          <h4 className="text-xs font-bold text-emerald-500 mb-2 flex items-center gap-2">
                            <Check className="w-3 h-3" /> Changes Applied
                          </h4>
                          <ul className="space-y-1">
                             {result.changes.map((change, idx) => (
                               <li key={idx} className="text-xs text-emerald-200/70 flex items-start gap-2">
                                 <span className="mt-1 w-1 h-1 rounded-full bg-emerald-500/50 block"></span>
                                 {change}
                               </li>
                             ))}
                          </ul>
                       </div>
                     )}
                     <pre className="flex-1 p-4 overflow-auto font-mono text-sm text-emerald-400/90 leading-relaxed whitespace-pre-wrap">
                      {result.cleaned}
                    </pre>
                  </div>
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-600 p-8 text-center">
                    <ArrowRight className="w-12 h-12 mb-3 opacity-20" />
                    <p className="text-sm">Output will appear here after processing.</p>
                  </div>
                )}
              </div>

              {/* Comments Sidebar */}
              {showComments && (
                 <div className="w-72 border-l border-white/5 bg-black/20 flex flex-col animate-in slide-in-from-right duration-300">
                    <div className="p-3 border-b border-white/5 text-xs font-semibold text-zinc-400">
                       Team Comments
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                       {comments.map(c => (
                         <div key={c.id} className="text-sm">
                            <div className="flex justify-between items-baseline mb-1">
                               <span className="font-semibold text-zinc-300 text-xs">{c.user}</span>
                               <span className="text-[10px] text-zinc-600">{c.date.toLocaleDateString()}</span>
                            </div>
                            <p className="text-zinc-400 bg-white/5 p-2 rounded-lg border border-white/5">{c.text}</p>
                         </div>
                       ))}
                    </div>
                    <div className="p-3 border-t border-white/5">
                       <input 
                         type="text" 
                         value={newComment}
                         onChange={(e) => setNewComment(e.target.value)}
                         onKeyDown={(e) => e.key === 'Enter' && handleAddComment()}
                         placeholder="Add annotation..."
                         className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:border-fuchsia-500/50 focus:outline-none"
                       />
                    </div>
                 </div>
              )}
            </div>
          </Card>
          
          <div className="h-[88px] shrink-0 flex items-center justify-between px-2">
              <div className="text-xs text-zinc-500">
                Powered by <span className="font-semibold text-fuchsia-500">Gemini 2.5 Flash</span>
              </div>
              {result?.cleaned && (
                <button onClick={() => {setResult(null); setInstructions(''); }} className="text-zinc-500 hover:text-white flex items-center gap-2 text-xs transition-colors">
                  <RotateCcw className="w-3 h-3" /> Reset Output
                </button>
              )}
          </div>
        </div>
      </div>

      {/* Export Modal */}
      <Modal isOpen={showExportModal} onClose={() => setShowExportModal(false)} title="Export Data" footer={
        <div className="flex justify-end gap-3 w-full">
           <button onClick={() => setShowExportModal(false)} className="px-4 py-2 rounded-xl text-sm font-medium text-zinc-400 hover:text-white hover:bg-white/5 transition-colors">Cancel</button>
           <button onClick={handleExportSubmit} className="px-4 py-2 rounded-xl text-sm font-bold bg-white text-black hover:bg-zinc-200 transition-colors">Export File</button>
        </div>
      }>
         <div className="space-y-6">
            <div>
               <label className="text-sm font-medium text-zinc-300 mb-3 block">File Format</label>
               <div className="grid grid-cols-2 gap-3">
                  {['csv', 'json', 'sql', 'pdf', 'xlsx'].map(fmt => (
                     <div 
                        key={fmt} 
                        onClick={() => setExportConfig({...exportConfig, format: fmt})}
                        className={`cursor-pointer border rounded-xl p-3 flex items-center gap-3 transition-all ${exportConfig.format === fmt ? 'bg-fuchsia-500/10 border-fuchsia-500/50 ring-1 ring-fuchsia-500/20' : 'bg-white/5 border-white/10 hover:border-white/20'}`}
                     >
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${exportConfig.format === fmt ? 'bg-fuchsia-500 text-white' : 'bg-zinc-800 text-zinc-400'}`}>
                           {fmt === 'json' ? <FileJson className="w-4 h-4"/> : fmt === 'sql' ? <Database className="w-4 h-4"/> : <FileText className="w-4 h-4"/>}
                        </div>
                        <span className={`text-sm font-medium uppercase ${exportConfig.format === fmt ? 'text-white' : 'text-zinc-400'}`}>{fmt}</span>
                     </div>
                  ))}
               </div>
            </div>

            <div className="space-y-3">
               <div>
                  <label className="text-sm font-medium text-zinc-300 mb-1.5 block">Export Template</label>
                  <select 
                     value={exportConfig.template}
                     onChange={(e) => setExportConfig({...exportConfig, template: e.target.value})}
                     className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:border-fuchsia-500/50 focus:outline-none appearance-none"
                  >
                     <option value="standard">Standard Export (Raw Data)</option>
                     <option value="summary">Executive Summary Report</option>
                     <option value="clean_only">Cleaned Columns Only</option>
                  </select>
               </div>
               <div>
                  <label className="text-sm font-medium text-zinc-300 mb-1.5 block">Encoding</label>
                  <select 
                     value={exportConfig.encoding}
                     onChange={(e) => setExportConfig({...exportConfig, encoding: e.target.value})}
                     className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:border-fuchsia-500/50 focus:outline-none appearance-none"
                  >
                     <option value="utf-8">UTF-8 (Universal)</option>
                     <option value="ascii">ASCII</option>
                     <option value="latin1">Latin-1 (ISO-8859-1)</option>
                  </select>
               </div>
            </div>
         </div>
      </Modal>

      {/* Share Modal */}
      <Modal isOpen={showShareModal} onClose={() => setShowShareModal(false)} title="Share Project" footer={
         <button onClick={() => setShowShareModal(false)} className="w-full py-2.5 bg-fuchsia-600 hover:bg-fuchsia-500 text-white rounded-xl text-sm font-bold transition-colors">Done</button>
      }>
         <div className="space-y-6">
            <div className="space-y-3">
               <label className="text-sm font-medium text-zinc-300">Invite Team Members</label>
               <div className="flex gap-2">
                  <input 
                    type="email" 
                    placeholder="colleague@company.com" 
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    className="flex-1 bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:border-fuchsia-500/50 focus:outline-none"
                  />
                  <button className="px-4 py-2.5 bg-white text-black hover:bg-zinc-200 rounded-xl text-sm font-bold transition-colors">Invite</button>
               </div>
            </div>
            
            <div>
               <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">People with access</h4>
               <div className="space-y-3">
                  {[
                     { name: 'You', email: 'me@workspace.com', role: 'Owner' },
                     { name: 'Alex Johnson', email: 'alex@workspace.com', role: 'Editor' },
                     { name: 'Sarah Lee', email: 'sarah@workspace.com', role: 'Viewer' }
                  ].map((user, i) => (
                     <div key={i} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                           <div className="w-8 h-8 rounded-full bg-gradient-to-br from-zinc-700 to-zinc-800 flex items-center justify-center text-xs font-bold text-white border border-white/10">
                              {user.name.charAt(0)}
                           </div>
                           <div>
                              <p className="text-sm font-medium text-white">{user.name}</p>
                              <p className="text-xs text-zinc-500">{user.email}</p>
                           </div>
                        </div>
                        <span className="text-xs text-zinc-400 bg-white/5 px-2 py-1 rounded-md border border-white/5">{user.role}</span>
                     </div>
                  ))}
               </div>
            </div>
            
            <div className="pt-2">
               <div className="flex items-center gap-2 p-3 bg-fuchsia-500/10 border border-fuchsia-500/20 rounded-xl">
                  <Share2 className="w-4 h-4 text-fuchsia-400" />
                  <div className="flex-1">
                     <p className="text-xs font-medium text-fuchsia-200">Anyone with the link can view</p>
                  </div>
                  <button className="text-xs font-bold text-fuchsia-400 hover:text-fuchsia-300">Copy Link</button>
               </div>
            </div>
         </div>
      </Modal>
    </div>
  );
};
