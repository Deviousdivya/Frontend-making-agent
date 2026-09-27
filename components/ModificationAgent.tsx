'use client';

import React, { useState } from 'react';
import {
  Sparkles,
  Send,
  History,
  RotateCcw,
  Palette,
  Layout,
  MessageSquare,
  Wand2,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { ProjectVersion } from '@/lib/types';

interface ModificationAgentProps {
  onModify: (instruction: string) => void;
  isModifying: boolean;
  versions: ProjectVersion[];
  currentVersionIndex: number;
  onRestoreVersion: (index: number) => void;
}

export const ModificationAgent: React.FC<ModificationAgentProps> = ({
  onModify,
  isModifying,
  versions,
  currentVersionIndex,
  onRestoreVersion,
}) => {
  const [instruction, setInstruction] = useState('');

  const quickPrompts = [
    { label: 'Change primary color to blue', icon: Palette, category: 'Color' },
    { label: 'Add a testimonials section', icon: MessageSquare, category: 'Content' },
    { label: 'Replace the hero section with a bakery hero', icon: Wand2, category: 'Hero' },
    { label: 'Make the navbar sticky', icon: Layout, category: 'Layout' },
    { label: 'Remove the pricing section', icon: Layout, category: 'Section' },
    { label: 'Add interactive FAQ accordion', icon: MessageSquare, category: 'Feature' },
  ];

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!instruction.trim() || isModifying) return;
    onModify(instruction.trim());
    setInstruction('');
  };

  const handleSelectQuickPrompt = (promptText: string) => {
    if (isModifying) return;
    onModify(promptText);
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xl backdrop-blur-xl space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-500 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              Natural Language AI Refinement
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20">
                Interactive
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Prompt Gemini to dynamically alter styling, layout, sections, or themes
            </p>
          </div>
        </div>

        {/* Current Version Indicator */}
        <div className="text-xs text-slate-400 flex items-center gap-1.5 bg-slate-950 px-2.5 py-1.5 rounded-lg border border-slate-800">
          <History className="w-3.5 h-3.5 text-indigo-400" />
          <span>v1.{currentVersionIndex}</span>
        </div>
      </div>

      {/* Quick Action Suggestion Chips */}
      <div className="space-y-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block">
          Assignment Example Instructions:
        </span>
        <div className="flex flex-wrap gap-2">
          {quickPrompts.map((item, idx) => (
            <button
              key={idx}
              onClick={() => handleSelectQuickPrompt(item.label)}
              disabled={isModifying}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-950/80 hover:bg-indigo-950/50 hover:text-indigo-300 text-slate-300 border border-slate-800 hover:border-indigo-600/50 transition duration-150 disabled:opacity-50 text-left group"
            >
              <item.icon className="w-3 h-3 text-slate-500 group-hover:text-indigo-400 transition-colors" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Prompt Input Form */}
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative flex items-center bg-slate-950 border border-slate-800 focus-within:border-indigo-500 rounded-xl p-1.5 transition">
          <input
            type="text"
            value={instruction}
            onChange={(e) => setInstruction(e.target.value)}
            placeholder="Type any instruction (e.g. 'Add a newsletter subscribe banner', 'Change hero copy to SaaS marketing')..."
            disabled={isModifying}
            className="w-full bg-transparent px-3 py-2 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={!instruction.trim() || isModifying}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition shadow-md shadow-indigo-600/20 disabled:opacity-40 disabled:pointer-events-none cursor-pointer shrink-0"
          >
            {isModifying ? (
              <>
                <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                <span>Modifying...</span>
              </>
            ) : (
              <>
                <span>Apply</span>
                <Send className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      </form>

      {/* Version History & Rollback Timeline */}
      {versions.length > 1 && (
        <div className="pt-2 border-t border-slate-800/80">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1">
              <History className="w-3 h-3 text-indigo-400" />
              Iteration History ({versions.length} versions)
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {versions.map((v, i) => (
              <button
                key={v.version}
                onClick={() => onRestoreVersion(i)}
                disabled={isModifying || i === currentVersionIndex}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono transition ${
                  i === currentVersionIndex
                    ? 'bg-indigo-600 text-white font-semibold shadow-sm'
                    : 'bg-slate-950 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                }`}
                title={`Revert to ${v.instruction}`}
              >
                <span>v1.{i}</span>
                <span className="text-[10px] text-slate-400 font-sans max-w-[120px] truncate hidden sm:inline">
                  {v.instruction}
                </span>
                {i !== currentVersionIndex && <RotateCcw className="w-2.5 h-2.5 ml-1 opacity-70" />}
              </button>
            ))}
          </div>

          {versions[currentVersionIndex]?.explanation && (
            <p className="mt-2 text-xs text-indigo-300/90 bg-indigo-950/30 p-2 rounded-lg border border-indigo-900/40">
              💡 <span className="font-semibold">Applied in v1.{currentVersionIndex}:</span>{' '}
              {versions[currentVersionIndex].explanation}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
