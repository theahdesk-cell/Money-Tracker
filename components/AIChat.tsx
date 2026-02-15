
import React, { useState, useRef, useEffect } from 'react';
import { Send, MessageSquare, Bot, User, RotateCcw, Sparkles } from 'lucide-react';
import { chatWithGemini } from '../services/geminiService';
import { ChatMessage } from '../types';

interface AIChatProps {
  isUnlocked: boolean;
}

const AIChat: React.FC<AIChatProps> = ({ isUnlocked }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.content }]
      }));
      history.push({ role: 'user', parts: [{ text: input }] });

      const reply = await chatWithGemini(history);
      const botMessage: ChatMessage = { role: 'model', content: reply || "I'm sorry, I couldn't process that." };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', content: "Error connecting to AI. Please check your connection." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-12rem)] flex flex-col bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden">
      <header className="px-8 py-6 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-indigo-600 rounded-xl">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900 leading-none">Assistant</h1>
            <span className="text-[10px] text-green-500 font-bold uppercase tracking-widest flex items-center mt-1">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5 animate-pulse"></span>
              Online
            </span>
          </div>
        </div>
        <button 
          onClick={() => setMessages([])}
          className="p-2 hover:bg-slate-50 rounded-xl text-slate-400 transition-colors"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/30">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center space-y-4 text-center px-12">
            <div className="p-6 bg-indigo-50 rounded-[2rem] text-indigo-600">
               <Sparkles className="w-12 h-12" />
            </div>
            <h3 className="text-xl font-black text-slate-800">Ready to Help</h3>
            <p className="text-slate-400 text-sm max-w-xs">
              Ask me anything. I can help with emails, code, strategy, or just conversation.
            </p>
          </div>
        )}
        
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}>
            <div className={`max-w-[85%] flex space-x-3 ${m.role === 'user' ? 'flex-row-reverse space-x-reverse' : 'flex-row'}`}>
              <div className={`mt-1 p-2 rounded-xl h-fit shrink-0 ${m.role === 'user' ? 'bg-indigo-600' : 'bg-white border border-slate-200 shadow-sm'}`}>
                {m.role === 'user' ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-indigo-600" />}
              </div>
              <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                m.role === 'user' 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
                  : 'bg-white border border-slate-200 text-slate-700 shadow-sm'
              }`}>
                {m.content}
              </div>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start animate-pulse">
            <div className="flex space-x-3">
              <div className="p-2 bg-white border border-slate-200 rounded-xl h-fit">
                <Bot className="w-4 h-4 text-slate-300" />
              </div>
              <div className="p-4 bg-white border border-slate-200 rounded-2xl flex space-x-1.5 items-center">
                <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce delay-150"></div>
                <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce delay-300"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      <footer className="p-6 bg-white border-t border-slate-100">
        <div className="relative group">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your message..."
            className="w-full pl-6 pr-14 py-4 bg-slate-50 border-none rounded-2xl text-slate-900 focus:ring-2 focus:ring-indigo-500 shadow-inner"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className={`absolute right-2 top-1/2 -translate-y-1/2 p-3 rounded-xl transition-all ${
              input.trim() && !isLoading ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100 scale-100' : 'bg-slate-200 text-slate-400 scale-90'
            }`}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        {!isUnlocked && (
          <p className="text-[10px] text-slate-400 text-center mt-3 font-bold uppercase tracking-widest">
            Free usage: Context memory limited
          </p>
        )}
      </footer>
    </div>
  );
};

export default AIChat;
