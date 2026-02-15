
import React, { useState } from 'react';
import { 
  ImageIcon, 
  Sparkles, 
  Download, 
  RotateCcw, 
  Maximize, 
  Layout,
  History,
  Clock,
  Zap,
  Loader2
} from 'lucide-react';
import { generateImage } from '../services/geminiService';

interface AIImageGenProps {
  isUnlocked: boolean;
}

const AIImageGen: React.FC<AIImageGenProps> = ({ isUnlocked }) => {
  const [prompt, setPrompt] = useState('');
  const [ratio, setRatio] = useState<"1:1" | "16:9" | "9:16">("1:1");
  const [result, setResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<string[]>([]);

  const handleGenerate = async () => {
    if (!prompt.trim() || isLoading) return;
    
    setIsLoading(true);
    setResult(null);
    try {
      const imageUrl = await generateImage(prompt, ratio);
      if (imageUrl) {
        setResult(imageUrl);
        setHistory(prev => [imageUrl, ...prev.slice(0, 4)]);
      }
    } catch (error) {
      console.error(error);
      alert("Failed to generate image. Please check your API key or connection.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-2 bg-indigo-600 rounded-xl">
              <ImageIcon className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">AI Art Generator</h1>
          </div>
          <p className="text-slate-500">Transform your words into stunning visuals.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Controls */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Image Description</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={5}
                className="w-full px-4 py-3 bg-slate-50 border-none rounded-2xl text-slate-900 focus:ring-2 focus:ring-indigo-500 resize-none"
                placeholder="A futuristic city with flying cars and neon lights, high detail, cyberpunk style..."
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Aspect Ratio</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: '1:1', icon: Layout, label: 'Square' },
                  { id: '16:9', icon: Maximize, label: 'Wide' },
                  { id: '9:16', icon: Maximize, label: 'Portrait', className: 'rotate-90' }
                ].map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setRatio(r.id as any)}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
                      ratio === r.id ? 'bg-indigo-50 border-indigo-200 text-indigo-600 shadow-sm' : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200'
                    }`}
                  >
                    <r.icon className={`w-5 h-5 mb-1 ${r.className || ''}`} />
                    <span className="text-[10px] font-bold">{r.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={isLoading || !prompt}
              className={`w-full py-4 flex items-center justify-center space-x-2 rounded-2xl font-black text-lg transition-all shadow-lg ${
                isLoading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-100 text-white'
              }`}
            >
              {isLoading ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>Generate Art</span>
                </>
              )}
            </button>
          </div>

          {history.length > 0 && (
            <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm space-y-4">
              <h4 className="font-bold text-slate-800 flex items-center text-sm">
                <History className="w-4 h-4 mr-2 text-indigo-500" /> Recent History
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {history.map((img, i) => (
                  <button 
                    key={i} 
                    onClick={() => setResult(img)}
                    className="aspect-square rounded-xl overflow-hidden border border-slate-100 hover:ring-2 hover:ring-indigo-500 transition-all"
                  >
                    <img src={img} alt="History" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Preview Area */}
        <div className="lg:col-span-2 space-y-6">
          <div className={`bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col relative transition-all duration-500 ${ratio === '9:16' ? 'aspect-[9/16] max-h-[800px] mx-auto w-fit' : ratio === '16:9' ? 'aspect-video' : 'aspect-square'}`}>
            {isLoading ? (
              <div className="flex-1 flex flex-col items-center justify-center space-y-6 bg-slate-50/50">
                <div className="relative">
                  <div className="w-24 h-24 border-4 border-slate-200 border-t-indigo-600 rounded-full animate-spin"></div>
                  <Sparkles className="absolute inset-0 m-auto w-8 h-8 text-indigo-400" />
                </div>
                <div className="text-center space-y-1">
                  <p className="font-black text-slate-700">Brewing your masterpiece...</p>
                  <p className="text-xs text-slate-400 px-12">AI is processing pixels and light based on your prompt.</p>
                </div>
              </div>
            ) : result ? (
              <div className="relative h-full group">
                <img src={result} alt="AI Generated" className="w-full h-full object-cover animate-in fade-in zoom-in-95 duration-700" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
                   <a 
                    href={result} 
                    download="ai-art.png"
                    className="p-4 bg-white rounded-2xl text-slate-900 hover:scale-110 transition-transform"
                   >
                     <Download className="w-6 h-6" />
                   </a>
                   <button 
                    onClick={handleGenerate}
                    className="p-4 bg-white rounded-2xl text-indigo-600 hover:scale-110 transition-transform"
                   >
                     <RotateCcw className="w-6 h-6" />
                   </button>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center space-y-6 text-slate-200 p-12 text-center">
                <div className="p-10 bg-slate-50 rounded-full">
                  <ImageIcon className="w-24 h-24" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-slate-300">No Image Generated</h3>
                  <p className="text-slate-400 max-w-sm mx-auto mt-2">Enter a prompt and hit generate to see the magic happen.</p>
                </div>
              </div>
            )}
            
            {!isUnlocked && !isLoading && !result && (
              <div className="absolute top-6 right-6 p-4 bg-orange-50/80 backdrop-blur rounded-2xl border border-orange-100 max-w-[200px]">
                <div className="flex items-center space-x-2 mb-1">
                  <Zap className="w-4 h-4 text-orange-600" />
                  <span className="text-xs font-bold text-orange-600">Free Account</span>
                </div>
                <p className="text-[10px] text-orange-800 leading-tight">Image resolution is capped at standard quality. Unlock Premium for 2K/4K renders.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIImageGen;
