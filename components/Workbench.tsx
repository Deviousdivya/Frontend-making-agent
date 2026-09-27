'use client';

import React, { useState } from 'react';
import {
  Columns2,
  Eye,
  Code2,
  Layers,
  Sparkles,
  ExternalLink,
  ChevronRight,
  Info,
} from 'lucide-react';
import { ClonedProject } from '@/lib/types';
import { SandboxPreview } from './SandboxPreview';
import { TargetWebsiteInspector } from './TargetWebsiteInspector';
import { CodeInspector } from './CodeInspector';
import { ModificationAgent } from './ModificationAgent';

interface WorkbenchProps {
  project: ClonedProject;
  onModify: (instruction: string) => void;
  isModifying: boolean;
  onRestoreVersion: (index: number) => void;
}

export const Workbench: React.FC<WorkbenchProps> = ({
  project,
  onModify,
  isModifying,
  onRestoreVersion,
}) => {
  const [viewMode, setViewMode] = useState<'split' | 'preview' | 'code'>('split');

  const currentVersion = project.versions[project.currentVersion] || project.versions[0];
  const activeHtml = currentVersion ? currentVersion.html : project.code.html;
  const activeReact = currentVersion ? currentVersion.reactJsx : project.code.reactJsx;

  return (
    <div className="w-full space-y-6">
      {/* Workbench Header & View Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl backdrop-blur-md">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-white tracking-tight">
              {project.scrapedData.navigation.brandName || project.siteTitle} Frontend
            </h2>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              Live Recreated
            </span>
          </div>
          <p className="text-xs text-slate-400 flex items-center gap-1.5">
            <span>Source:</span>
            <a
              href={project.originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-400 hover:underline flex items-center gap-1"
            >
              {project.originalUrl}
              <ExternalLink className="w-3 h-3" />
            </a>
          </p>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center gap-1 bg-slate-950 p-1.5 rounded-xl border border-slate-800 self-start sm:self-auto">
          <button
            onClick={() => setViewMode('split')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              viewMode === 'split'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Columns2 className="w-3.5 h-3.5" />
            <span>Split View</span>
          </button>

          <button
            onClick={() => setViewMode('preview')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              viewMode === 'preview'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Full Preview</span>
          </button>

          <button
            onClick={() => setViewMode('code')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              viewMode === 'code'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Code & Specs</span>
          </button>
        </div>
      </div>

      {/* Main View Area */}
      {viewMode === 'split' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[680px]">
          {/* Left: Original Target Blueprint */}
          <div className="lg:col-span-4 h-[680px]">
            <TargetWebsiteInspector data={project.scrapedData} />
          </div>

          {/* Right: Live Sandboxed Recreated UI */}
          <div className="lg:col-span-8 h-[680px]">
            <SandboxPreview htmlCode={activeHtml} isUpdating={isModifying} />
          </div>
        </div>
      )}

      {viewMode === 'preview' && (
        <div className="h-[750px]">
          <SandboxPreview htmlCode={activeHtml} isUpdating={isModifying} />
        </div>
      )}

      {viewMode === 'code' && (
        <div className="h-[750px]">
          <CodeInspector
            htmlCode={activeHtml}
            reactJsx={activeReact}
            siteName={project.scrapedData.navigation.brandName || project.siteTitle}
          />
        </div>
      )}

      {/* AI Refinement & Modification Agent Section */}
      <div className="pt-2">
        <ModificationAgent
          onModify={onModify}
          isModifying={isModifying}
          versions={project.versions}
          currentVersionIndex={project.currentVersion}
          onRestoreVersion={onRestoreVersion}
        />
      </div>
    </div>
  );
};
