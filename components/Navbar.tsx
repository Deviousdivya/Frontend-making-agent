'use client';

import React from 'react';
import { Bot, Sparkles, Layers, Cpu, ExternalLink, RefreshCw } from 'lucide-react';

interface NavbarProps {
  onReset: () => void;
  activeUrl?: string;
  isProcessing?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onReset, activeUrl, isProcessing }) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-950/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-cyan-400 p-[1px] shadow-lg shadow-indigo-500/20">
            <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
              <Bot className="w-5 h-5 text-indigo-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base tracking-tight text-white">
                Frontend Cloning Agent
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                Autonomous
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              Analyze Public URLs · Recreate Frontend · Natural Language Refinement
            </p>
          </div>
        </div>

        {/* Status & Actions */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span>Gemini 3.8 Flash</span>
          </div>

          {activeUrl && (
            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-400 max-w-[220px] truncate">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span className="truncate">{activeUrl.replace(/^https?:\/\//, '')}</span>
            </div>
          )}

          {activeUrl && (
            <button
              onClick={onReset}
              disabled={isProcessing}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 transition disabled:opacity-50"
              title="Start a new website cloning task"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">New Clone</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
