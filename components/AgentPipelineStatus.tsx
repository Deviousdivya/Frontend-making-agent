'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  CircleDashed,
  Terminal,
  ChevronDown,
  ChevronUp,
  Cpu,
  Palette,
  Layout,
  Code2,
  Sparkles,
} from 'lucide-react';
import { AgentLog } from '@/lib/types';

interface PipelineStatusProps {
  currentStage: 'idle' | 'inspecting' | 'extracting' | 'synthesizing' | 'modifying' | 'ready';
  logs: AgentLog[];
  siteName?: string;
}

export const AgentPipelineStatus: React.FC<PipelineStatusProps> = ({
  currentStage,
  logs,
  siteName,
}) => {
  const [showLogs, setShowLogs] = useState(false);

  const steps = [
    {
      id: 'inspect',
      title: 'Scrape & DOM Traversal',
      description: 'Fetch HTML, metadata & headings',
      icon: Terminal,
      active: currentStage === 'inspecting',
      done: ['extracting', 'synthesizing', 'modifying', 'ready'].includes(currentStage),
    },
    {
      id: 'extract',
      title: 'Design Token Extraction',
      description: 'Palette, typography & theme',
      icon: Palette,
      active: currentStage === 'extracting',
      done: ['synthesizing', 'modifying', 'ready'].includes(currentStage),
    },
    {
      id: 'architecture',
      title: 'Component Mapping',
      description: 'Nav, hero, features & layout',
      icon: Layout,
      active: currentStage === 'synthesizing',
      done: ['modifying', 'ready'].includes(currentStage),
    },
    {
      id: 'synthesis',
      title: 'Gemini Code Synthesis',
      description: 'Tailwind + React execution',
      icon: Code2,
      active: currentStage === 'synthesizing' || currentStage === 'modifying',
      done: currentStage === 'ready',
    },
  ];

  return (
    <div className="w-full bg-slate-900/80 border border-slate-800 rounded-2xl p-4 shadow-xl backdrop-blur-md">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-ping"></div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
            AI Autonomous Agent Pipeline
          </span>
          {siteName && (
            <span className="text-xs font-medium px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800/50">
              {siteName}
            </span>
          )}
        </div>

        <button
          onClick={() => setShowLogs(!showLogs)}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white px-2 py-1 rounded bg-slate-800/50 hover:bg-slate-800 transition self-start sm:self-auto"
        >
          <Terminal className="w-3.5 h-3.5 text-cyan-400" />
          <span>Agent Logs ({logs.length})</span>
          {showLogs ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Stepper Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.id}
              className={`p-3 rounded-xl border transition-all ${
                step.active
                  ? 'bg-indigo-950/40 border-indigo-500/80 shadow-md shadow-indigo-500/10 animate-pulse-subtle'
                  : step.done
                  ? 'bg-slate-800/40 border-emerald-900/40'
                  : 'bg-slate-900/40 border-slate-800/50 opacity-60'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                    step.active
                      ? 'bg-indigo-600 text-white'
                      : step.done
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/50'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                {step.done ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : step.active ? (
                  <CircleDashed className="w-4 h-4 text-indigo-400 animate-spin" />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-slate-700"></span>
                )}
              </div>
              <h4 className="font-semibold text-xs text-white mb-0.5">{step.title}</h4>
              <p className="text-[11px] text-slate-400 leading-snug">{step.description}</p>
            </div>
          );
        })}
      </div>

      {/* Expandable Agent Log Terminal */}
      {showLogs && (
        <div className="mt-4 pt-3 border-t border-slate-800">
          <div className="bg-slate-950 rounded-xl p-3 font-mono text-[11px] max-h-48 overflow-y-auto space-y-1.5 border border-slate-800">
            {logs.length === 0 ? (
              <p className="text-slate-500 italic">No agent logs recorded yet.</p>
            ) : (
              logs.map((log) => (
                <div key={log.id} className="flex items-start gap-2">
                  <span className="text-slate-500 select-none">
                    [{new Date(log.timestamp).toLocaleTimeString()}]
                  </span>
                  <span
                    className={`font-semibold uppercase text-[10px] px-1 py-0.2 rounded ${
                      log.type === 'success'
                        ? 'text-emerald-400 bg-emerald-950/60'
                        : log.type === 'warn'
                        ? 'text-amber-400 bg-amber-950/60'
                        : log.type === 'error'
                        ? 'text-rose-400 bg-rose-950/60'
                        : 'text-indigo-400 bg-indigo-950/60'
                    }`}
                  >
                    {log.stage}
                  </span>
                  <span className="text-slate-300">{log.message}</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
