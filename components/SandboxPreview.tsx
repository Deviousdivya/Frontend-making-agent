'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  Monitor,
  Tablet,
  Smartphone,
  Maximize2,
  Minimize2,
  RotateCcw,
  Sparkles,
  ExternalLink,
  Code2,
} from 'lucide-react';

interface SandboxPreviewProps {
  htmlCode: string;
  isUpdating?: boolean;
}

export const SandboxPreview: React.FC<SandboxPreviewProps> = ({ htmlCode, isUpdating }) => {
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [key, setKey] = useState(0);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const handleRefresh = () => {
    setKey((prev) => prev + 1);
  };

  // Ensure iframe content is written directly when htmlCode or key changes
  useEffect(() => {
    if (!iframeRef.current) return;
    const iframe = iframeRef.current;
    
    // Write directly to iframe document for bulletproof cross-browser rendering
    try {
      const doc = iframe.contentDocument || iframe.contentWindow?.document;
      if (doc) {
        doc.open();
        doc.write(htmlCode || '<html><body style="font-family:sans-serif;padding:2rem;text-align:center;color:#64748b;">Loading reconstructed preview...</body></html>');
        doc.close();
      }
    } catch (e) {
      console.warn('Direct iframe doc.write failed, relying on srcDoc attribute:', e);
    }
  }, [htmlCode, key]);

  const handleOpenNewTab = () => {
    try {
      const blob = new Blob([htmlCode], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      window.open(url, '_blank');
    } catch (err) {
      console.error('Failed to open preview in new tab', err);
    }
  };

  const getDeviceWidth = () => {
    switch (device) {
      case 'mobile':
        return 'max-w-[375px]';
      case 'tablet':
        return 'max-w-[768px]';
      case 'desktop':
      default:
        return 'w-full';
    }
  };

  return (
    <div
      className={`flex flex-col bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 ${
        isFullscreen ? 'fixed inset-4 z-50 bg-slate-950/98 backdrop-blur-2xl' : 'h-full min-h-[640px]'
      }`}
    >
      {/* Top Sandbox Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-950 border-b border-slate-800">
        {/* Device Switcher */}
        <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setDevice('desktop')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              device === 'desktop'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Desktop</span>
          </button>
          <button
            onClick={() => setDevice('tablet')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              device === 'tablet'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Tablet className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Tablet (768px)</span>
          </button>
          <button
            onClick={() => setDevice('mobile')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              device === 'mobile'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Mobile (375px)</span>
          </button>
        </div>

        {/* Status Tag */}
        <div className="hidden md:flex items-center gap-2 text-xs text-slate-400">
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            Interactive AI Frontend
          </span>
        </div>

        {/* Sandbox Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleOpenNewTab}
            className="hidden sm:flex items-center gap-1 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition text-xs font-medium"
            title="Open preview in new tab"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open Tab</span>
          </button>
          <button
            onClick={handleRefresh}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
            title="Reload Sandbox"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Frame Container */}
      <div className="relative flex-1 bg-slate-950/70 p-2 sm:p-4 flex items-center justify-center overflow-auto min-h-[580px]">
        {isUpdating && (
          <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm z-30 flex flex-col items-center justify-center gap-3">
            <div className="w-10 h-10 border-3 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
            <p className="text-sm font-semibold text-white animate-pulse flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              Re-rendering modified frontend in real-time...
            </p>
          </div>
        )}

        <div
          className={`${getDeviceWidth()} w-full h-[620px] transition-all duration-300 bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-700/60 relative`}
        >
          <iframe
            ref={iframeRef}
            key={key}
            srcDoc={htmlCode}
            title="Frontend Sandbox"
            className="w-full h-full border-0 select-text"
            sandbox="allow-scripts allow-same-origin allow-forms"
          />
        </div>
      </div>
    </div>
  );
};
