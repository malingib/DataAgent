import React, { useState, useRef, useEffect } from 'react';
import { createChatSession, sendMessageStream } from '../services/geminiService';
import { Message } from '../types';
import { Send, Bot, User, Sparkles, RefreshCw, Command } from 'lucide-react';
import { Chat, GenerateContentResponse } from "@google/genai";

const FAQs = [
  "How can I normalize date formats in my CSV?",
  "What's the best way to handle missing values?",
  "Analyze trends in my recent sales data.",
  "Write a Python script to clean duplicates."
];

export const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'model',
      content: "Hello! I'm your Data Analytics & Cleanup Agent. I can help you process data, write cleanup scripts, or interpret trends. How can I assist you today?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const chatSessionRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatSessionRef.current = createChatSession();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isStreaming]);

  const handleSendMessage = async (text: string = inputValue) => {
    if (!text.trim() || !chatSessionRef.current || isStreaming) return;

    const userMsgId = Date.now().toString();
    const userMessage: Message = {
      id: userMsgId,
      role: 'user',
      content: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsStreaming(true);

    const modelMsgId = (Date.now() + 1).toString();
    setMessages(prev => [...prev, {
      id: modelMsgId,
      role: 'model',
      content: '', // Start empty
      timestamp: new Date()
    }]);

    try {
      const resultStream = await sendMessageStream(chatSessionRef.current, text);
      
      let fullText = '';
      
      for await (const chunk of resultStream) {
        const chunkText = (chunk as GenerateContentResponse).text || '';
        fullText += chunkText;
        
        setMessages(prev => prev.map(msg => 
          msg.id === modelMsgId ? { ...msg, content: fullText } : msg
        ));
      }
      
    } catch (error) {
      setMessages(prev => prev.map(msg => 
        msg.id === modelMsgId ? { ...msg, content: "I encountered an error processing your request. Please try again.", isError: true } : msg
      ));
    } finally {
      setIsStreaming(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-500">
       <div className="mb-4 shrink-0 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-fuchsia-500" />
              AI Assistant
            </h2>
            <p className="text-zinc-400">Ask questions about your data or get help with analytics.</p>
          </div>
        </div>

      <div className="flex-1 bg-[#18181B] rounded-2xl border border-white/5 shadow-xl flex flex-col min-h-0 overflow-hidden relative">
        <div className="flex-1 overflow-y-auto p-4 space-y-6 scroll-smooth">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border border-white/5 shadow-md ${msg.role === 'user' ? 'bg-zinc-800' : 'bg-gradient-to-br from-fuchsia-600 to-purple-600'}`}>
                {msg.role === 'user' ? <User className="w-5 h-5 text-zinc-300" /> : <Bot className="w-5 h-5 text-white" />}
              </div>
              <div className={`max-w-[85%] rounded-2xl px-5 py-3 text-sm leading-relaxed shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-zinc-800 text-white rounded-tr-none border border-white/5' 
                  : 'bg-white/5 text-zinc-200 rounded-tl-none border border-white/5'
              } ${msg.isError ? 'bg-rose-500/10 text-rose-300 border-rose-500/20' : ''}`}>
                <div className="whitespace-pre-wrap">{msg.content || (isStreaming && msg.id === messages[messages.length-1].id ? 'Thinking...' : '')}</div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Actions/FAQs - Floating above input */}
        {messages.length < 3 && (
          <div className="px-4 pb-2 flex gap-2 overflow-x-auto no-scrollbar mask-gradient-x">
            {FAQs.map((faq, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(faq)}
                className="whitespace-nowrap px-4 py-2 bg-zinc-900/80 hover:bg-zinc-800 text-zinc-400 hover:text-fuchsia-400 text-xs font-medium rounded-xl border border-white/5 transition-all hover:border-fuchsia-500/30 backdrop-blur-md"
              >
                {faq}
              </button>
            ))}
          </div>
        )}

        <div className="p-4 border-t border-white/5 bg-[#18181B]">
          <div className="relative flex items-center">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message to the agent..."
              rows={1}
              className="w-full pl-5 pr-12 py-4 rounded-xl bg-zinc-900/50 border border-white/5 text-white placeholder:text-zinc-600 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 focus:outline-none resize-none shadow-inner text-sm"
              style={{ minHeight: '56px', maxHeight: '120px' }}
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={!inputValue.trim() || isStreaming}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-fuchsia-600 text-white rounded-lg hover:bg-fuchsia-500 disabled:opacity-50 disabled:hover:bg-fuchsia-600 transition-colors shadow-lg shadow-fuchsia-500/20"
            >
              {isStreaming ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            </button>
          </div>
          <div className="text-center mt-3 flex items-center justify-center gap-2">
            <Command className="w-3 h-3 text-zinc-600" />
            <span className="text-[10px] text-zinc-600 uppercase tracking-widest">AI Agent Active • Gemini 2.5 Flash</span>
          </div>
        </div>
      </div>
    </div>
  );
};