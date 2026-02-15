
import React, { useState, useRef, useEffect } from 'react';
import { 
  FileImage, 
  RefreshCcw, 
  Minimize2, 
  Maximize2, 
  Scissors, 
  FileText, 
  Zap, 
  ShieldCheck,
  PlusCircle,
  ArrowRightLeft,
  Settings,
  Image as ImageIcon,
  ChevronLeft,
  Download,
  Loader2,
  Trash2,
  Check
} from 'lucide-react';
import { editImage } from '../services/geminiService';

interface ImageToolkitProps {
  isUnlocked: boolean;
}

type ToolID = 'convert' | 'compress' | 'resize' | 'crop' | 'bg-remove' | 'enhance' | 'pdf' | 'watermark' | null;

const ImageToolkit: React.FC<ImageToolkitProps> = ({ isUnlocked }) => {
  const [selectedTool, setSelectedTool] = useState<ToolID>(null);
  const [sourceImage, setSourceImage] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [settings, setSettings] = useState({
    format: 'image/png',
    quality: 0.8,
    width: 800,
    height: 800,
    watermarkText: 'CorePrompt',
    cropRatio: '1:1'
  });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const tools = [
    { id: 'convert', label: 'Convert Format', icon: ArrowRightLeft, desc: 'JPG, PNG, WebP, BMP', color: 'indigo' },
    { id: 'compress', label: 'Compress Tool', icon: Minimize2, desc: 'Reduce file size, keep quality', color: 'emerald' },
    { id: 'resize', label: 'Resize Image', icon: Maximize2, desc: 'Change dimensions precisely', color: 'blue' },
    { id: 'crop', label: 'Smart Crop', icon: Scissors, desc: 'Perfect ratios for social', color: 'orange' },
    { id: 'bg-remove', label: 'AI BG Remover', icon: Zap, desc: 'One-click background removal', color: 'rose', premium: true },
    { id: 'enhance', label: 'AI Enhancer', icon: ShieldCheck, desc: 'Sharpen and fix blurry photos', color: 'violet', premium: true },
    { id: 'watermark', label: 'Watermark', icon: PlusCircle, desc: 'Protect your visual property', color: 'teal' },
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => setSourceImage(event.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const processImage = async () => {
    if (!sourceImage) return;
    
    const isPremiumTool = tools.find(t => t.id === selectedTool)?.premium;
    if (isPremiumTool && !isUnlocked) {
      alert("This is a premium tool. Please unlock it via our sponsor system!");
      return;
    }

    setIsProcessing(true);
    setResultImage(null);

    try {
      if (selectedTool === 'bg-remove' || selectedTool === 'enhance') {
        const prompt = selectedTool === 'bg-remove' 
          ? "Remove the background of this image and return the main subject on a pure white background."
          : "Enhance this image: improve clarity, adjust lighting for a professional look, and sharpen details.";
        const result = await editImage(sourceImage, prompt);
        setResultImage(result);
      } else {
        // Local Canvas Processing
        const img = new Image();
        img.src = sourceImage;
        await new Promise((res) => (img.onload = res));

        const canvas = canvasRef.current!;
        const ctx = canvas.getContext('2d')!;

        // Handle Resizing/Cropping Canvas Setup
        let drawWidth = img.width;
        let drawHeight = img.height;
        let startX = 0;
        let startY = 0;

        if (selectedTool === 'resize') {
          canvas.width = settings.width;
          canvas.height = settings.height;
          drawWidth = settings.width;
          drawHeight = settings.height;
        } else if (selectedTool === 'crop') {
          const [rw, rh] = settings.cropRatio.split(':').map(Number);
          const targetRatio = rw / rh;
          const currentRatio = img.width / img.height;
          
          if (currentRatio > targetRatio) {
            drawWidth = img.height * targetRatio;
            drawHeight = img.height;
            startX = (img.width - drawWidth) / 2;
          } else {
            drawWidth = img.width;
            drawHeight = img.width / targetRatio;
            startY = (img.height - drawHeight) / 2;
          }
          canvas.width = drawWidth;
          canvas.height = drawHeight;
        } else {
          canvas.width = img.width;
          canvas.height = img.height;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        if (selectedTool === 'crop') {
           ctx.drawImage(img, startX, startY, drawWidth, drawHeight, 0, 0, canvas.width, canvas.height);
        } else {
           ctx.drawImage(img, 0, 0, drawWidth, drawHeight);
        }

        if (selectedTool === 'watermark') {
          ctx.font = 'bold 48px Inter';
          ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
          ctx.textAlign = 'center';
          ctx.fillText(settings.watermarkText, canvas.width / 2, canvas.height - 50);
        }

        const dataUrl = canvas.toDataURL(settings.format, settings.quality);
        setResultImage(dataUrl);
      }
    } catch (err) {
      console.error(err);
      alert("Processing failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const currentTool = tools.find(t => t.id === selectedTool);

  if (selectedTool && sourceImage) {
    return (
      <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-300">
        <header className="flex items-center justify-between">
          <button 
            onClick={() => { setSelectedTool(null); setResultImage(null); }}
            className="flex items-center text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors"
          >
            <ChevronLeft className="w-4 h-4 mr-1" /> Back to Tools
          </button>
          <div className="flex items-center space-x-2">
            <div className={`p-2 bg-${currentTool?.color}-50 text-${currentTool?.color}-600 rounded-lg`}>
              {currentTool && <currentTool.icon className="w-5 h-5" />}
            </div>
            <h2 className="text-xl font-black text-slate-900">{currentTool?.label}</h2>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-16rem)]">
          {/* Controls Panel */}
          <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm space-y-6 overflow-y-auto">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Settings</h3>
            
            {selectedTool === 'convert' && (
              <div className="space-y-4">
                <label className="block text-sm font-bold text-slate-700">Output Format</label>
                <select 
                  className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-indigo-500"
                  value={settings.format}
                  onChange={e => setSettings({...settings, format: e.target.value})}
                >
                  <option value="image/png">PNG (Lossless)</option>
                  <option value="image/jpeg">JPG (Standard)</option>
                  <option value="image/webp">WebP (Efficient)</option>
                </select>
              </div>
            )}

            {selectedTool === 'compress' && (
              <div className="space-y-4">
                <label className="block text-sm font-bold text-slate-700">Quality: {Math.round(settings.quality * 100)}%</label>
                <input 
                  type="range" min="0.1" max="1" step="0.05"
                  value={settings.quality}
                  onChange={e => setSettings({...settings, quality: parseFloat(e.target.value)})}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none accent-indigo-600"
                />
              </div>
            )}

            {selectedTool === 'resize' && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-400">Width (px)</label>
                  <input 
                    type="number" value={settings.width}
                    onChange={e => setSettings({...settings, width: parseInt(e.target.value)})}
                    className="w-full bg-slate-50 border-none rounded-xl py-3 px-4"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-400">Height (px)</label>
                  <input 
                    type="number" value={settings.height}
                    onChange={e => setSettings({...settings, height: parseInt(e.target.value)})}
                    className="w-full bg-slate-50 border-none rounded-xl py-3 px-4"
                  />
                </div>
              </div>
            )}

            {selectedTool === 'crop' && (
              <div className="space-y-4">
                <label className="block text-sm font-bold text-slate-700">Aspect Ratio</label>
                <div className="grid grid-cols-2 gap-2">
                  {['1:1', '4:5', '16:9', '9:16'].map(ratio => (
                    <button 
                      key={ratio}
                      onClick={() => setSettings({...settings, cropRatio: ratio})}
                      className={`py-2 rounded-xl text-xs font-bold border transition-all ${settings.cropRatio === ratio ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-slate-50 text-slate-500 border-transparent hover:border-slate-200'}`}
                    >
                      {ratio}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {selectedTool === 'watermark' && (
              <div className="space-y-4">
                <label className="block text-sm font-bold text-slate-700">Overlay Text</label>
                <input 
                  type="text" value={settings.watermarkText}
                  onChange={e => setSettings({...settings, watermarkText: e.target.value})}
                  className="w-full bg-slate-50 border-none rounded-xl py-3 px-4"
                />
              </div>
            )}

            <div className="pt-6 border-t border-slate-50">
              <button 
                onClick={processImage}
                disabled={isProcessing}
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl shadow-lg shadow-indigo-100 flex items-center justify-center transition-all disabled:opacity-50"
              >
                {isProcessing ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Check className="w-5 h-5 mr-2" /> Apply Changes</>}
              </button>
            </div>
          </div>

          {/* Viewport */}
          <div className="lg:col-span-3 flex flex-col bg-slate-900 rounded-[2.5rem] overflow-hidden relative group">
            <div className="flex-1 flex items-center justify-center p-8 bg-[radial-gradient(#ffffff10_1px,transparent_1px)] [background-size:20px_20px]">
              {isProcessing ? (
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 border-4 border-white/20 border-t-indigo-500 rounded-full animate-spin mx-auto"></div>
                  <p className="text-white font-black text-sm tracking-widest uppercase animate-pulse">Processing...</p>
                </div>
              ) : (
                <div className="relative max-w-full max-h-full">
                  <img 
                    src={resultImage || sourceImage} 
                    alt="Editor View" 
                    className="max-w-full max-h-full shadow-2xl rounded-lg animate-in fade-in duration-500"
                  />
                  {!resultImage && (
                    <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] text-white font-bold uppercase tracking-widest border border-white/10">
                      Original Preview
                    </div>
                  )}
                  {resultImage && (
                    <div className="absolute top-4 left-4 bg-emerald-500 px-3 py-1 rounded-full text-[10px] text-white font-bold uppercase tracking-widest border border-emerald-400">
                      Processed Result
                    </div>
                  )}
                </div>
              )}
            </div>
            
            {/* Viewport Footer */}
            <div className="px-8 py-4 bg-slate-800/50 backdrop-blur-sm border-t border-white/5 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                 <button 
                  onClick={() => { setSourceImage(null); setResultImage(null); }}
                  className="p-2 text-slate-400 hover:text-rose-400 transition-colors"
                 >
                   <Trash2 className="w-5 h-5" />
                 </button>
              </div>
              {resultImage && (
                <a 
                  href={resultImage} 
                  download={`coreprompt-${selectedTool}.png`}
                  className="bg-white text-slate-900 px-6 py-2 rounded-xl font-black text-xs uppercase flex items-center hover:bg-slate-100 transition-all active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" /> Download Result
                </a>
              )}
            </div>
          </div>
        </div>
        
        {/* Hidden Canvas for Processing */}
        <canvas ref={canvasRef} className="hidden" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-2 bg-indigo-600 rounded-xl">
              <Settings className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Image Toolkit</h1>
          </div>
          <p className="text-slate-500">Professional utilities for all your visual content.</p>
        </div>
      </header>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {tools.map((tool) => {
          const isRestricted = tool.premium && !isUnlocked;
          return (
            <button
              key={tool.id}
              onClick={() => setSelectedTool(tool.id as ToolID)}
              className={`group p-6 rounded-[2rem] border text-left transition-all relative overflow-hidden flex flex-col items-start ${
                isRestricted 
                  ? 'bg-slate-50 border-slate-200 opacity-80' 
                  : 'bg-white border-slate-100 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-50 active:scale-[0.98]'
              }`}
            >
              <div className={`p-4 bg-${tool.color}-50 text-${tool.color}-600 rounded-2xl mb-6 transition-transform group-hover:scale-110`}>
                <tool.icon className="w-8 h-8" />
              </div>
              
              <div className="flex-1 space-y-1">
                <h3 className="font-black text-slate-900 flex items-center">
                  {tool.label}
                  {tool.premium && (
                    <Zap className={`ml-2 w-3 h-3 ${isUnlocked ? 'text-indigo-500' : 'text-orange-500'}`} />
                  )}
                </h3>
                <p className="text-xs text-slate-400 font-medium leading-relaxed">{tool.desc}</p>
              </div>

              {isRestricted && (
                <div className="absolute top-4 right-4 bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                  Locked
                </div>
              )}
              
              {!isRestricted && (
                <div className="mt-6 w-full py-2 bg-slate-50 group-hover:bg-indigo-600 group-hover:text-white rounded-xl text-center text-xs font-black uppercase tracking-widest transition-colors">
                  Select Tool
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Dropzone area */}
      <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-12 text-center space-y-8 animate-in fade-in delay-300">
         <div className="max-w-md mx-auto space-y-6">
            <div className="w-24 h-24 bg-indigo-50 rounded-[2rem] flex items-center justify-center mx-auto text-indigo-600">
              <FileImage className="w-12 h-12" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-slate-900">Upload Image</h3>
              <p className="text-slate-400">First, upload an image to start applying professional tools and AI enhancements.</p>
            </div>
            <label className="block">
              <span className="sr-only">Choose file</span>
              <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="block w-full text-sm text-slate-500 file:mr-4 file:py-4 file:px-8 file:rounded-2xl file:border-0 file:text-sm file:font-black file:bg-indigo-600 file:text-white hover:file:bg-indigo-700 cursor-pointer" 
              />
            </label>
         </div>
      </div>
    </div>
  );
};

export default ImageToolkit;
