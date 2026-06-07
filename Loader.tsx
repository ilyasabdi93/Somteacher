import { useEffect, useState } from 'react';
import { Cpu, Smartphone } from 'lucide-react';

interface LoaderProps {
  onComplete: () => void;
  language: 'en' | 'so';
}

export default function Loader({ onComplete, language }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [phaseText, setPhaseText] = useState('');

  const loadingTextsEn = [
    "Loading 3D SomTech Marketplace...",
    "Securing client environment...",
    "Calibrating Somali & English databases...",
    "Bootstrapping interactive catalog...",
    "Ready to shop!"
  ];

  const loadingTextsSo = [
    "Soo rarayo Dukaanka SomTech...",
    "Sugayo badbaadada daalacashada...",
    "Diyaarinayo macluumaadka labada luuqadood...",
    "Hagaajinayo agabka casriga ah...",
    "Waa diyaar, ku soo dhawaada!"
  ];

  useEffect(() => {
    const texts = language === 'so' ? loadingTextsSo : loadingTextsEn;
    
    // Smooth progress simulation
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 600);
          return 100;
        }
        const step = Math.floor(Math.random() * 15) + 5;
        const next = Math.min(100, prev + step);
        
        // Update phase text
        const textIndex = Math.min(
          texts.length - 1,
          Math.floor((next / 100) * texts.length)
        );
        setPhaseText(texts[textIndex]);
        
        return next;
      });
    }, 150);

    return () => clearInterval(interval);
  }, [language]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-radial from-slate-900 via-slate-950 to-black text-white p-6">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20" />
      
      {/* Immersive 3D styled icon chamber */}
      <div className="relative mb-8 flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-500 p-0.5 shadow-[0_0_50px_rgba(6,182,212,0.3)] animate-bounce duration-1000">
        <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-slate-950">
          <Smartphone className="h-10 w-10 text-cyan-400 animate-pulse" />
        </div>
        <div className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-500 shadow-lg">
          <Cpu className="h-3 w-3 text-white animate-spin duration-3000" />
        </div>
      </div>

      {/* Futuristic Typography */}
      <h1 className="text-2xl font-bold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-indigo-300 mb-2">
        SOMTECH
      </h1>
      
      {/* Subtext phase indicators */}
      <p className="min-h-[24px] text-sm font-mono text-cyan-300/80 mb-6 text-center tracking-medium max-w-sm px-4">
        {phaseText}
      </p>

      {/* Futuristic Progress bar */}
      <div className="w-64 max-w-xs bg-slate-800 h-1.5 rounded-full overflow-hidden p-[1px] outline-1 outline-cyan-500/20 shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]">
        <div 
          className="bg-gradient-to-r from-cyan-500 via-sky-400 to-indigo-500 h-full rounded-full transition-all duration-150 ease-out shadow-[0_0_10px_rgba(6,182,212,0.7)]"
          style={{ width: `${progress}%` }}
        />
      </div>

      <span className="mt-2 text-xs font-mono text-slate-500">
        {progress}%
      </span>
    </div>
  );
}
