'use client';

import React, { useState } from 'react';
import { Code2, Copy, Check, Download, FileCode, CheckCircle2 } from 'lucide-react';

interface CodeInspectorProps {
  htmlCode: string;
  reactJsx: string;
  siteName: string;
}

export const CodeInspector: React.FC<CodeInspectorProps> = ({ htmlCode, reactJsx, siteName }) => {
  const [activeTab, setActiveTab] = useState<'html' | 'react'>('html');
  const [copied, setCopied] = useState(false);

  const currentCode = activeTab === 'html' ? htmlCode : reactJsx;
  const fileName =
    activeTab === 'html'
      ? `${siteName.toLowerCase().replace(/\s+/g, '-')}-frontend.html`
      : `${siteName.replace(/\s+/g, '')}Frontend.tsx`;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([currentCode], {
      type: activeTab === 'html' ? 'text/html' : 'text/plain',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const lineCount = currentCode.split('\n').length;

  return (
    <div className="h-full flex flex-col bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-950 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('html')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              activeTab === 'html'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>HTML + Tailwind</span>
          </button>
          <button
            onClick={() => setActiveTab('react')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              activeTab === 'react'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>React JSX Component</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono text-slate-500 hidden sm:inline">
            {lineCount} lines · {(currentCode.length / 1024).toFixed(1)} KB
          </span>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-medium text-slate-300 hover:text-white transition"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied!' : 'Copy'}</span>
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-medium text-slate-300 hover:text-white transition"
            title="Download source code"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Download</span>
          </button>
        </div>
      </div>

      {/* Code Text Area / Viewer */}
      <div className="relative flex-1 p-4 bg-slate-950 overflow-auto font-mono text-xs text-slate-300 leading-relaxed selection:bg-indigo-600 selection:text-white">
        <pre className="whitespace-pre">{currentCode}</pre>
      </div>
    </div>
  );
};
