
import React, { useState, useRef, useEffect } from 'react';
import { getFitnessAdvice } from '../services/geminiService';
import { ChatMessage } from '../types';

const AICoach: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async (e: React.FormEvent | string) => {
    const text = typeof e === 'string' ? e : input;
    if (typeof e !== 'string') e.preventDefault();
    if (!text.trim() || loading) return;

    const userMsg: ChatMessage = { role: 'user', text };
    // Optimistically update messages
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    // Pass the message history up to this point
    const reply = await getFitnessAdvice(messages, text);
    const coachMsg: ChatMessage = { role: 'model', text: reply };
    setMessages(prev => [...prev, coachMsg]);
    setLoading(false);
  };

  const presetQueries = [
    { label: "High Protein Nepali Diet", query: "Can you suggest a high protein diet plan using common Nepali foods for muscle building?" },
    { label: "Home Workout (No Equipment)", query: "Give me a 30-minute full body home workout plan with no equipment." },
    { label: "Weight Loss Strategy", query: "I want to lose 5kg in 2 months. What should my daily routine at the gym look like?" }
  ];

  return (
    <div className="animate-in fade-in duration-700 min-h-[90vh] flex flex-col">
      <section className="py-12 bg-slate-900 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-accent/20 text-accent px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4 shadow-[0_0_15px_rgba(163,230,53,0.1)]">
            <i className="fa-solid fa-bolt"></i> Powered by Gemini AI
          </div>
          <h1 className="font-oswald text-5xl md:text-6xl font-bold uppercase text-white mb-4">Himalayan <span className="text-accent italic">AI Coach</span></h1>
          <p className="text-gray-400 max-w-2xl mx-auto">Your localized fitness companion for personalized workouts and nutritional guidance in Nepal.</p>
        </div>
      </section>

      <section className="flex-grow bg-slate-950 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-8 h-full">
          {/* Sidebar / presets */}
          <div className="lg:w-1/4 space-y-6">
            <div className="glass-card p-6 rounded-3xl border border-white/5 shadow-xl">
              <h3 className="text-white font-bold uppercase text-xs mb-6 tracking-[0.2em] border-b border-white/10 pb-2">Training Shortcuts</h3>
              <div className="space-y-3">
                {presetQueries.map((item, idx) => (
                  <button 
                    key={idx}
                    onClick={() => handleSend(item.query)}
                    className="w-full text-left p-4 rounded-2xl bg-slate-900/50 hover:bg-slate-800 text-xs text-gray-300 border border-white/5 transition-all hover:border-accent/30 flex items-center justify-between group"
                  >
                    <span>{item.label}</span>
                    <i className="fa-solid fa-chevron-right text-[10px] opacity-0 group-hover:opacity-100 transition-opacity"></i>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-brandBlue/10 p-6 rounded-3xl border border-brandBlue/20 shadow-lg">
              <div className="flex items-center gap-3 text-brandBlue mb-4">
                <i className="fa-solid fa-circle-info text-xl"></i>
                <h4 className="font-bold uppercase text-xs tracking-wider">Hydration Tip</h4>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">
                Kathmandu's altitude and dry air can dehydrate you faster than you think. Aim for an extra 500ml of water for every 30 minutes of training.
              </p>
            </div>
          </div>

          {/* Chat area */}
          <div className="lg:w-3/4 flex flex-col glass-card rounded-3xl border border-white/10 overflow-hidden shadow-2xl h-[650px] relative">
            <div className="bg-slate-900/80 backdrop-blur-md p-5 border-b border-white/10 flex items-center justify-between z-10">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-primary shadow-lg shadow-accent/20">
                    <i className="fa-solid fa-user-ninja text-lg"></i>
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-slate-900 rounded-full"></div>
                </div>
                <div>
                  <span className="text-white font-bold text-sm tracking-wide uppercase block">AI Coaching Session</span>
                  <span className="text-[10px] text-accent font-bold uppercase tracking-widest">Active Connection</span>
                </div>
              </div>
              <button 
                onClick={() => setMessages([])}
                className="text-gray-500 hover:text-white transition-all w-8 h-8 rounded-full hover:bg-white/5 flex items-center justify-center"
                title="Reset Session"
              >
                <i className="fa-solid fa-rotate-right"></i>
              </button>
            </div>

            <div ref={scrollRef} className="flex-grow overflow-y-auto p-6 space-y-6 bg-slate-950/40">
              {messages.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-center px-8 animate-in fade-in duration-500">
                  <div className="w-20 h-20 bg-slate-900 rounded-3xl flex items-center justify-center mb-6 border border-white/10 shadow-2xl rotate-3 hover:rotate-0 transition-transform">
                    <i className="fa-solid fa-comments text-3xl text-accent"></i>
                  </div>
                  <h4 className="text-white font-oswald text-2xl font-bold uppercase mb-3">Namaste! I'm your AI Coach</h4>
                  <p className="text-sm text-gray-400 max-w-sm">What are your fitness goals today? I can help with bodybuilding, localized Nepali diet plans, or habit tracking.</p>
                </div>
              )}

              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}>
                  <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed shadow-lg ${
                    msg.role === 'user' 
                      ? 'bg-accent text-primary rounded-tr-none font-bold' 
                      : 'bg-slate-900/90 text-gray-200 rounded-tl-none border border-white/5 whitespace-pre-wrap'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start animate-pulse">
                  <div className="bg-slate-900/90 p-4 rounded-2xl rounded-tl-none border border-white/5 text-sm text-gray-400 italic flex items-center gap-3 shadow-md">
                    <div className="flex gap-1.5">
                      <div className="w-2 h-2 bg-accent rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                      <div className="w-2 h-2 bg-accent rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                      <div className="w-2 h-2 bg-accent rounded-full animate-bounce"></div>
                    </div>
                    Coach is crafting your response...
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={handleSend} className="p-5 bg-slate-900/90 backdrop-blur-md border-t border-white/10">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about diet, workouts, or training..."
                  className="flex-grow bg-slate-950/80 text-white rounded-2xl px-5 py-4 border border-white/10 focus:ring-2 focus:ring-accent/50 outline-none text-sm transition-all placeholder:text-gray-600"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="bg-accent text-primary w-14 h-14 rounded-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-lg shadow-accent/20 disabled:opacity-50 disabled:scale-100 disabled:shadow-none"
                  aria-label="Send message"
                >
                  <i className="fa-solid fa-paper-plane text-xl"></i>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AICoach;
