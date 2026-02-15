
import React, { useState } from 'react';
import { Sparkles, Send, Copy, RotateCcw, PenTool, Hash, Target, ChevronDown } from 'lucide-react';
import { generateSocialPost } from '../services/geminiService';

interface AIWriterProps {
  isUnlocked: boolean;
}

const AIWriter: React.FC<AIWriterProps> = ({ isUnlocked }) => {
  const [topic, setTopic] = useState('');
  const [platform, setPlatform] = useState('Instagram');
  const [tone, setTone] = useState('Professional');
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [usageCount, setUsageCount] = useState(0);

  const handleGenerate = async () => {
    if (!isUnlocked && usageCount >= 3) {
      alert("Daily limit reached for Free Mode. Visit our sponsor website to unlock unlimited access!");
      return;
    }

    if (!topic) return;
    setIsLoading(true);
    try {
      const output = await generateSocialPost(topic, platform, tone);
      setResult(output || '');
      setUsageCount(prev => prev + 1);
    } catch (error) {
      console.error(error);
      setResult("Oops! Something went wrong while generating your post. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    alert("Copied to clipboard!");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <header>
        <div className="flex items-center space-x-3 mb-2">
          <div className="p-2 bg-indigo-600 rounded-xl">
            <PenTool className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">AI Social Writer</h1>
        </div>
        <p className="text-slate-500">Generate high-converting social media content in seconds.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Post Topic / Product</label>
              <textarea
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                rows={4}
                className="w-full px-4 py-3 bg-slate-50 border-none rounded-2xl text-slate-900 focus:ring-2 focus:ring-indigo-500 resize-none"
                placeholder="What should the post be about?"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Platform</label>
                <div className="relative">
                  <select
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value)}
                    className="w-full appearance-none px-4 py-3 bg-slate-50 border-none rounded-xl text-slate-900 focus:ring-2 focus:ring-indigo-500"
                  >
                    <option>Instagram</option>
                    <option>LinkedIn</option>
                    <option>Twitter / X</option>
                    <option>Facebook</option>
                    <option>TikTok</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Tone</label>
                <div className="relative">
                  <select
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                    className="w-full appearance-none px-4 py-3 bg-slate-50 border-none rounded-xl text-slate-900 focus:ring-2 focus:ring-indigo-500"
                  >
                    <option>Professional</option>
                    <option>Witty / Funny</option>
                    <option>Urgent</option>
                    <option>Educational</option>
                    <option>Friendly</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={isLoading || !topic}
              className={`w-full py-4 flex items-center justify-center space-x-2 rounded-2xl font-bold transition-all shadow-lg ${
                isLoading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-100 text-white'
              }`}
            >
              {isLoading ? (
                <RotateCcw className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>Generate Content</span>
                </>
              )}
            </button>
            
            {!isUnlocked && (
              <div className="mt-4 p-3 bg-orange-50 rounded-xl border border-orange-100 flex items-center justify-between">
                <span className="text-xs font-medium text-orange-700">Free Uses Left: {Math.max(0, 3 - usageCount)} / 3</span>
                <span className="text-[10px] bg-orange-200 text-orange-800 px-2 py-0.5 rounded-full font-bold">LIMITED</span>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm h-full min-h-[400px] flex flex-col relative overflow-hidden">
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-50">
              <h4 className="font-bold text-slate-800 flex items-center">
                <Target className="w-4 h-4 mr-2 text-indigo-500" /> AI Draft
              </h4>
              {result && (
                <button 
                  onClick={copyToClipboard}
                  className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-indigo-600 transition-colors"
                  title="Copy to clipboard"
                >
                  <Copy className="w-5 h-5" />
                </button>
              )}
            </div>

            <div className="flex-1 whitespace-pre-wrap text-slate-600 leading-relaxed text-sm">
              {result || (
                <div className="h-full flex flex-col items-center justify-center text-slate-300 space-y-4">
                  <div className="p-4 bg-slate-50 rounded-full">
                    <Send className="w-10 h-10" />
                  </div>
                  <p className="text-center font-medium">Your generated post will appear here.</p>
                </div>
              )}
            </div>

            {/* AI Watermark */}
            <div className="absolute bottom-6 right-6 opacity-5 pointer-events-none">
                <Sparkles className="w-24 h-24" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIWriter;
