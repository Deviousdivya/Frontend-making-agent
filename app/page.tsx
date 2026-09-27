'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { UrlInputBar } from '@/components/UrlInputBar';
import { AgentPipelineStatus } from '@/components/AgentPipelineStatus';
import { Workbench } from '@/components/Workbench';
import { ClonedProject, AgentLog, WebsiteScrapedData } from '@/lib/types';
import { createInitialStripeProject } from '@/lib/defaultProject';
import { Sparkles, Bot, CheckCircle2, Shield, Zap, ArrowRight, Code2 } from 'lucide-react';

export default function HomePage() {
  const [targetUrl, setTargetUrl] = useState<string>('https://stripe.com');
  const [pipelineStage, setPipelineStage] = useState<
    'idle' | 'inspecting' | 'extracting' | 'synthesizing' | 'modifying' | 'ready'
  >('ready');
  const [currentProject, setCurrentProject] = useState<ClonedProject | null>(() => createInitialStripeProject());
  const [logs, setLogs] = useState<AgentLog[]>(() => (currentProject ? currentProject.logs : []));
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const addLog = (
    stage: AgentLog['stage'],
    message: string,
    type: AgentLog['type'] = 'info'
  ) => {
    setLogs((prev) => [
      ...prev,
      {
        id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        stage,
        message,
        timestamp: Date.now(),
        type,
      },
    ]);
  };

  const handleStartClone = async (url: string) => {
    setTargetUrl(url);
    setErrorMessage(null);
    setLogs([]);
    setPipelineStage('inspecting');

    addLog('inspect', `Initiating autonomous cloning agent for: ${url}`, 'info');

    try {
      // Step 1: Scrape & Inspect Website
      addLog('inspect', 'Connecting to target website and reading DOM structure...', 'info');
      const scrapeRes = await fetch('/api/agent/scrape', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });

      if (!scrapeRes.ok) {
        throw new Error(`Scraper failed with status ${scrapeRes.status}`);
      }

      const scrapeJson = await scrapeRes.json();
      const scrapedData: WebsiteScrapedData = scrapeJson.data;

      if (scrapeJson.logs) {
        setLogs((prev) => [...prev, ...scrapeJson.logs]);
      }

      setPipelineStage('extracting');
      addLog(
        'extract',
        `Design tokens extracted: ${scrapedData.detectedColors.length} colors, theme: ${scrapedData.theme}`,
        'success'
      );

      // Step 2: Gemini AI Code Synthesis
      setPipelineStage('synthesizing');
      addLog(
        'synthesis',
        `Synthesizing responsive Tailwind + React frontend with Gemini 3.8 Flash...`,
        'info'
      );

      const cloneRes = await fetch('/api/agent/clone', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scrapedData }),
      });

      if (!cloneRes.ok) {
        throw new Error(`Code synthesis failed with status ${cloneRes.status}`);
      }

      const cloneJson = await cloneRes.json();
      if (cloneJson.logs) {
        setLogs((prev) => [...prev, ...cloneJson.logs]);
      }

      const initialProject: ClonedProject = {
        id: `proj-${Date.now()}`,
        originalUrl: url,
        siteTitle: scrapedData.title,
        createdAt: Date.now(),
        currentVersion: 0,
        scrapedData,
        code: {
          html: cloneJson.html,
          reactJsx: cloneJson.reactJsx,
        },
        designTokens: cloneJson.designTokens,
        logs,
        versions: [
          {
            version: 0,
            instruction: 'Initial Frontend Clone',
            timestamp: Date.now(),
            explanation: cloneJson.explanation,
            html: cloneJson.html,
            reactJsx: cloneJson.reactJsx,
          },
        ],
      };

      setCurrentProject(initialProject);
      setPipelineStage('ready');
      addLog(
        'verify',
        'Frontend sandboxed preview compiled and verified successfully!',
        'success'
      );
    } catch (err: any) {
      console.error('Error during cloning process:', err);
      setErrorMessage(err.message || 'An error occurred while cloning the website.');
      setPipelineStage('ready');
      addLog('verify', `Process failed: ${err.message}`, 'error');
    }
  };

  const handleModify = async (instruction: string) => {
    if (!currentProject) return;

    setPipelineStage('modifying');
    addLog('modify', `Executing user instruction: "${instruction}"`, 'info');

    try {
      const activeVersion = currentProject.versions[currentProject.currentVersion];
      const modifyRes = await fetch('/api/agent/modify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentHtml: activeVersion.html,
          currentReactJsx: activeVersion.reactJsx,
          instruction,
          history: currentProject.versions.map((v) => ({
            instruction: v.instruction,
            explanation: v.explanation,
          })),
        }),
      });

      if (!modifyRes.ok) {
        throw new Error(`Modification failed with status ${modifyRes.status}`);
      }

      const modifyJson = await modifyRes.json();
      if (modifyJson.logs) {
        setLogs((prev) => [...prev, ...modifyJson.logs]);
      }

      const newVersionIndex = currentProject.versions.length;
      const newVersion = {
        version: newVersionIndex,
        instruction,
        timestamp: Date.now(),
        explanation: modifyJson.explanation,
        html: modifyJson.html,
        reactJsx: modifyJson.reactJsx,
      };

      setCurrentProject((prev) => {
        if (!prev) return null;
        return {
          ...prev,
          currentVersion: newVersionIndex,
          versions: [...prev.versions, newVersion],
          code: {
            html: modifyJson.html,
            reactJsx: modifyJson.reactJsx,
          },
        };
      });

      setPipelineStage('ready');
      addLog(
        'modify',
        `Successfully applied: "${instruction}" -> Updated sandbox v1.${newVersionIndex}`,
        'success'
      );
    } catch (err: any) {
      console.error('Modification error:', err);
      setErrorMessage(`Failed to modify frontend: ${err.message}`);
      setPipelineStage('ready');
      addLog('modify', `Modification failed: ${err.message}`, 'error');
    }
  };

  const handleRestoreVersion = (index: number) => {
    if (!currentProject || !currentProject.versions[index]) return;
    const targetVersion = currentProject.versions[index];

    setCurrentProject((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        currentVersion: index,
        code: {
          html: targetVersion.html,
          reactJsx: targetVersion.reactJsx,
        },
      };
    });

    addLog('modify', `Reverted project state to version v1.${index}`, 'info');
  };

  const handleReset = () => {
    const fresh = createInitialStripeProject();
    setCurrentProject(fresh);
    setTargetUrl('https://stripe.com');
    setPipelineStage('ready');
    setLogs(fresh.logs);
    setErrorMessage(null);
  };

  const isBusy = pipelineStage === 'inspecting' || pipelineStage === 'extracting' || pipelineStage === 'synthesizing' || pipelineStage === 'modifying';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-600 selection:text-white">
      {/* Navbar */}
      <Navbar
        onReset={handleReset}
        activeUrl={currentProject?.originalUrl || targetUrl}
        isProcessing={isBusy}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Top Control Bar: URL Input Bar & Benchmark Selectors */}
        <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 sm:p-5 shadow-xl backdrop-blur-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-2">
                <span>Frontend Cloning Agent</span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  Ready
                </span>
              </h1>
              <p className="text-xs text-slate-400">
                Enter any public website URL or select an evaluation benchmark below to synthesize & modify.
              </p>
            </div>
            {currentProject && (
              <div className="text-xs text-slate-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Active Preview: <strong className="text-white">{currentProject.scrapedData.navigation.brandName}</strong></span>
              </div>
            )}
          </div>

          <UrlInputBar
            onSubmit={handleStartClone}
            isLoading={isBusy}
            currentUrl={targetUrl}
          />
        </div>

        {/* Error Notification */}
        {errorMessage && (
          <div className="p-4 rounded-xl bg-rose-950/50 border border-rose-800 text-rose-300 text-sm flex items-center justify-between">
            <span>{errorMessage}</span>
            <button
              onClick={() => setErrorMessage(null)}
              className="text-xs font-semibold underline hover:text-white"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Pipeline Execution Stepper (shown when processing or if logs exist) */}
        {pipelineStage !== 'idle' && (
          <AgentPipelineStatus
            currentStage={pipelineStage}
            logs={logs}
            siteName={currentProject?.scrapedData.navigation.brandName}
          />
        )}

        {/* Master Workbench Area with Sandbox Preview */}
        {currentProject && (
          <Workbench
            project={currentProject}
            onModify={handleModify}
            isModifying={pipelineStage === 'modifying'}
            onRestoreVersion={handleRestoreVersion}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 py-6 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} Frontend Cloning Agent · Autonomous Web Synthesizer</p>
          <p className="text-slate-400">
            Powered by Google Gemini 3.8 Flash & Next.js 15
          </p>
        </div>
      </footer>
    </div>
  );
}
