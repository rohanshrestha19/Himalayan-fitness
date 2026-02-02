
import React, { useState, useRef, useEffect } from 'react';
import { getFitnessAdvice } from '../services/geminiService';
import { ChatMessage } from '../types';

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, isLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', text: input };
    setHistory(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const responseText = await getFitnessAdvice(history, input);
    const assistantMessage: ChatMessage = { role: 'model', text: responseText };
    
    setHistory(prev => [...prev, assistantMessage]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-accent text-primary p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center gap-2 font-bold"
        >
          <i className="fa-solid fa-user-ninja text-2xl"></i>
          <span className="hidden sm:inline">AI Coach</span>
        </button>
      ) : (
        <div className="bg-slate-900 border border-white/20 w-[90vw] sm:w-[350px] h-[500px] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
          {/* Header */}
          <div className="bg-slate-800 p-4 flex justify-between items-center border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-primary">
                <i className="fa-solid fa-bolt text-xl"></i>
              </div>
              <div>
                <h3 className="font-bold text-sm text-white leading-none">Himalayan AI Coach</h3>
                <span className="text-[10px] text-accent animate-pulse">Online</span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
              <i className="fa-solid fa-xmark text-xl"></i>
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-grow overflow-y-auto p-4 space-y-4 bg-slate-950/50">
            {history.length === 0 && (
              <div className="text-center mt-8">
                <p className="text-xs text-gray-400">Namaste! Ask me about localized diet plans, workouts, or training tips.</p>
                <div className="mt-4 flex flex-col gap-2">
                  <button 
                    onClick={() => setInput("Suggest a high protein Nepali diet.")}
                    className="text-[10px] bg-slate-800 hover:bg-slate-700 p-2 rounded-lg border border-white/5 transition-colors"
                  >
                    Nepali protein foods?
                  </button>
                  <button 
                    onClick={() => setInput("Give me a quick morning workout plan.")}
                    className="text-[10px] bg-slate-800 hover:bg-slate-700 p-2 rounded-lg border border-white/5 transition-colors"
                  >
                    Morning workout?
                  </button>
                </div>
              </div>
            )}
            
            {history.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-accent text-primary rounded-tr-none' 
                    : 'bg-slate-800 text-gray-200 rounded-tl-none border border-white/5 whitespace-pre-wrap'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-800 p-3 rounded-2xl rounded-tl-none border border-white/5 text-xs text-gray-400 italic flex items-center gap-2">
                  <i className="fa-solid fa-circle-notch animate-spin"></i>
                  Coach is thinking...
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-4 bg-slate-800 border-t border-white/10">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask your coach anything..."
                className="flex-grow bg-slate-950 text-white rounded-lg px-3 py-2 text-xs border border-white/5 focus:ring-1 focus:ring-accent outline-none"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="bg-accent text-primary w-10 h-10 rounded-lg flex items-center justify-center hover:scale-105 transition-transform disabled:opacity-50"
              >
                <i className="fa-solid fa-paper-plane"></i>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default AIAssistant;
