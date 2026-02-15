
import React, { useState, useEffect } from 'react';
import { 
  Lock, 
  ShieldCheck, 
  ExternalLink, 
  Timer, 
  ArrowRight, 
  CheckCircle2, 
  AlertTriangle,
  Zap,
  Loader2
} from 'lucide-react';
import { AppConfig, UnlockState } from '../types';

interface UnlockScreenProps {
  config: AppConfig;
  setUnlockState: React.Dispatch<React.SetStateAction<UnlockState>>;
}

const UnlockScreen: React.FC<UnlockScreenProps> = ({ config, setUnlockState }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [countdown, setCountdown] = useState(config.minWebsiteVisitSeconds);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    let timer: any;
    if (step === 2 && countdown > 0) {
      timer = setInterval(() => {
        setCountdown(prev => prev - 1);
      }, 1000);
    } else if (step === 2 && countdown === 0) {
      // Step 2 finished
    }
    return () => clearInterval(timer);
  }, [step, countdown]);

  const startVerification = () => {
    // Open in new tab simulating the visit
    window.open('https://www.coreprompting.com/unlock', '_blank');
    setStep(2);
  };

  const handleVerify = () => {
    setIsVerifying(true);
    // Simulate API call for token verification
    setTimeout(() => {
      const expires = new Date();
      expires.setHours(expires.getHours() + config.unlockDurationHours);
      
      const newState = {
        isUnlocked: true,
        expiresAt: expires.toISOString(),
        lastUnlockDate: new Date().toISOString()
      };
      
      setUnlockState(newState);
      setIsVerifying(false);
      setIsSuccess(true);
      setStep(3);
    }, 2500);
  };

  return (
    <div className="max-w-2xl mx-auto py-12 px-4">
      <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden">
        {/* Progress Bar */}
        <div className="flex h-1.5 w-full bg-slate-100">
          <div className={`transition-all duration-500 bg-indigo-600 ${step >= 1 ? 'w-1/3' : 'w-0'}`}></div>
          <div className={`transition-all duration-500 bg-indigo-600 ${step >= 2 ? 'w-1/3' : 'w-0'}`}></div>
          <div className={`transition-all duration-500 bg-indigo-600 ${step >= 3 ? 'w-1/3' : 'w-0'}`}></div>
        </div>

        <div className="p-8 md:p-12">
          {step === 1 && (
            <div className="space-y-8 text-center animate-in fade-in zoom-in-95 duration-300">
              <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-3xl flex items-center justify-center mx-auto shadow-lg shadow-indigo-100">
                <Lock className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-black text-slate-900">Unlock Full Potential</h2>
                <p className="text-slate-500 max-w-md mx-auto">
                  To keep our high-end AI services free for everyone, we ask you to visit our sponsor website. 
                  In exchange, you'll get <span className="text-indigo-600 font-bold">24 hours of unlimited access</span>.
                </p>
              </div>

              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                <div className="flex items-start space-x-3">
                  <div className="mt-1 p-1 bg-green-100 rounded-full"><CheckCircle2 className="w-4 h-4 text-green-600" /></div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">Unlimited AI Content</p>
                    <p className="text-xs text-slate-500">Zero usage caps on writing and generation.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="mt-1 p-1 bg-green-100 rounded-full"><CheckCircle2 className="w-4 h-4 text-green-600" /></div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">Premium Image Tools</p>
                    <p className="text-xs text-slate-500">Access background remover and HD art.</p>
                  </div>
                </div>
              </div>

              <button 
                onClick={startVerification}
                className="w-full py-5 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-lg rounded-2xl transition-all shadow-xl shadow-indigo-200 flex items-center justify-center group"
              >
                Visit CorePrompting to Unlock <ExternalLink className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
              
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Secure Verification System • One Visit = 24h Access</p>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-8 text-center animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="w-24 h-24 border-8 border-slate-100 border-t-indigo-600 rounded-full flex items-center justify-center mx-auto transition-all animate-spin">
                 <Timer className="w-10 h-10 text-indigo-600 -rotate-45" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-black text-slate-900">Verifying Your Visit</h2>
                <p className="text-slate-500">Please stay on our sponsor page for a few moments to generate your unique access token.</p>
              </div>

              <div className="py-8">
                <div className="text-6xl font-black text-slate-900 tabular-nums">{countdown}s</div>
                <p className="text-sm font-bold text-indigo-600 mt-2 uppercase tracking-widest">Generating Token...</p>
              </div>

              <div className="flex flex-col space-y-3">
                <button 
                  disabled={countdown > 0 || isVerifying}
                  onClick={handleVerify}
                  className={`w-full py-5 font-black text-lg rounded-2xl transition-all flex items-center justify-center ${
                    countdown > 0 
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                      : 'bg-green-600 hover:bg-green-700 text-white shadow-xl shadow-green-100'
                  }`}
                >
                  {isVerifying ? (
                    <>
                      <Loader2 className="mr-2 w-6 h-6 animate-spin" /> Verifying...
                    </>
                  ) : (
                    <>
                      {countdown > 0 ? `Wait ${countdown}s` : 'Claim Your 24h Access'} <Zap className="ml-2 w-5 h-5" />
                    </>
                  )}
                </button>
                <button 
                  onClick={() => setStep(1)}
                  className="text-slate-400 hover:text-slate-600 text-sm font-medium"
                >
                  Restart Process
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-8 text-center animate-in fade-in zoom-in-95 duration-500">
              <div className="w-20 h-20 bg-green-50 text-green-600 rounded-3xl flex items-center justify-center mx-auto shadow-lg shadow-green-100">
                <ShieldCheck className="w-12 h-12" />
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-black text-slate-900">Access Granted!</h2>
                <p className="text-slate-500">Your premium session is now active. Enjoy unlimited AI usage for the next 24 hours.</p>
              </div>

              <div className="p-6 bg-green-50 rounded-3xl border border-green-100 flex items-center justify-center space-x-3">
                <Timer className="w-5 h-5 text-green-600" />
                <span className="font-bold text-green-700">Expires in 23h 59m</span>
              </div>

              <button 
                onClick={() => window.location.hash = '#/'}
                className="w-full py-5 bg-slate-900 hover:bg-slate-800 text-white font-black text-lg rounded-2xl transition-all shadow-xl shadow-slate-200 flex items-center justify-center group"
              >
                Start Creating <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="flex items-center justify-center space-x-2 text-xs font-bold text-amber-600 bg-amber-50 px-4 py-2 rounded-full w-fit mx-auto">
                <AlertTriangle className="w-3 h-3" />
                <span>One unlock per device/IP every 24h.</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UnlockScreen;
