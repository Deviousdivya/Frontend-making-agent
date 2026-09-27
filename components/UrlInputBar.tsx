'use client';

import React, { useState } from 'react';
import { Globe, ArrowRight, Sparkles, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import { BENCHMARK_PRESETS } from '@/lib/presets';

interface UrlInputBarProps {
  onSubmit: (url: string) => void;
  isLoading: boolean;
  currentUrl?: string;
}

export const UrlInputBar: React.FC<UrlInputBarProps> = ({ onSubmit, isLoading, currentUrl }) => {
  const [inputUrl, setInputUrl] = useState(currentUrl || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl.trim() || isLoading) return;
    onSubmit(inputUrl.trim());
  };

  const handleSelectPreset = (url: string) => {
    setInputUrl(url);
    onSubmit(url);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Search Input Form */}
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 rounded-2xl blur-md opacity-25 group-hover:opacity-50 transition duration-500 group-focus-within:opacity-75"></div>
        <div className="relative flex items-center bg-slate-900/90 border border-slate-700/80 rounded-2xl p-2 shadow-2xl backdrop-blur-xl">
          <div className="pl-4 pr-2 text-slate-400">
            <Globe className="w-5 h-5 text-indigo-400 animate-pulse" />
          </div>
          <input
            type="text"
            value={inputUrl}
            onChange={(e) => setInputUrl(e.target.value)}
            placeholder="Enter any website URL (e.g. https://stripe.com, linear.app, airbnb.com)..."
            disabled={isLoading}
            className="w-full bg-transparent px-3 py-3.5 text-sm sm:text-base text-white placeholder-slate-400 focus:outline-none disabled:opacity-50 font-medium"
          />
          <button
            type="submit"
            disabled={!inputUrl.trim() || isLoading}
            className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition transform active:scale-95 disabled:opacity-50 disabled:pointer-events-none cursor-pointer shrink-0"
          >
            {isLoading ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                <span>Cloning Site...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span className="hidden sm:inline">Clone Frontend</span>
                <span className="sm:hidden">Clone</span>
                <ArrowRight className="w-4 h-4 ml-0.5" />
              </>
            )}
          </button>
        </div>
      </form>

      {/* Preset Evaluation Benchmarks */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs text-slate-400 px-1">
          <span className="font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            Evaluation Benchmark Websites (1-Click Evaluation):
          </span>
          <span className="hidden sm:inline text-slate-400">or enter any live public URL above</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {BENCHMARK_PRESETS.map((preset) => {
            const isSelected = currentUrl?.toLowerCase().includes(preset.id);
            return (
              <button
                key={preset.id}
                onClick={() => handleSelectPreset(preset.url)}
                disabled={isLoading}
                className={`relative text-left p-3.5 rounded-xl border transition-all duration-200 group flex flex-col justify-between ${
                  isSelected
                    ? 'bg-indigo-950/40 border-indigo-500 shadow-md shadow-indigo-500/10'
                    : 'bg-slate-900/60 hover:bg-slate-900 border-slate-800 hover:border-slate-700'
                } disabled:opacity-50`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-bold text-sm text-white group-hover:text-indigo-300 transition-colors flex items-center gap-1.5">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: preset.accentColor }}
                      ></span>
                      {preset.name}
                    </span>
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                      {preset.badge}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {preset.description}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="font-mono">{preset.url.replace('https://', '')}</span>
                  <span className="text-indigo-400 group-hover:translate-x-0.5 transition-transform">
                    Clone →
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
