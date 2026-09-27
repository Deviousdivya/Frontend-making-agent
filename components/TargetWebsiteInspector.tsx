'use client';

import React, { useState } from 'react';
import {
  Globe,
  Palette,
  Layout,
  Navigation,
  ExternalLink,
  Copy,
  Check,
  Tag,
  ShieldCheck,
  Layers,
} from 'lucide-react';
import { WebsiteScrapedData } from '@/lib/types';

interface TargetWebsiteInspectorProps {
  data: WebsiteScrapedData;
}

export const TargetWebsiteInspector: React.FC<TargetWebsiteInspectorProps> = ({ data }) => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopy = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1800);
  };

  return (
    <div className="h-full bg-slate-900 border border-slate-800 rounded-2xl p-5 overflow-y-auto space-y-6">
      {/* Header Info */}
      <div className="space-y-2 pb-4 border-b border-slate-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-indigo-400" />
            <h3 className="font-bold text-sm text-white">Target Site Blueprint</h3>
          </div>
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 uppercase tracking-wide">
            {data.sourceType.replace('_', ' ')}
          </span>
        </div>
        <p className="font-semibold text-base text-white leading-snug">{data.title}</p>
        <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{data.description}</p>
        <div className="pt-1">
          <a
            href={data.normalizedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 transition"
          >
            <span>Visit original site</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Extracted Brand Colors */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
          <Palette className="w-3.5 h-3.5 text-pink-400" />
          <span>Extracted Color Palette</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {data.detectedColors.map((col, idx) => (
            <button
              key={idx}
              onClick={() => handleCopy(col.hex)}
              className="flex items-center gap-2 p-2 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition text-left group"
              title="Click to copy hex code"
            >
              <div
                className="w-6 h-6 rounded-lg border border-white/20 shrink-0 shadow-inner"
                style={{ backgroundColor: col.hex }}
              />
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-medium text-white truncate">{col.name}</p>
                <p className="text-[10px] font-mono text-slate-400 group-hover:text-indigo-400 flex items-center gap-1">
                  {col.hex}
                  {copiedHex === col.hex ? (
                    <Check className="w-2.5 h-2.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-2.5 h-2.5 opacity-0 group-hover:opacity-100" />
                  )}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Navigation Structure */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
          <Navigation className="w-3.5 h-3.5 text-cyan-400" />
          <span>Navigation Architecture</span>
        </div>
        <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">Brand:</span>
            <span className="font-semibold text-white">{data.navigation.brandName}</span>
          </div>
          <div className="text-xs space-y-1">
            <span className="text-slate-400 block mb-1">Nav Anchors ({data.navigation.links.length}):</span>
            <div className="flex flex-wrap gap-1.5">
              {data.navigation.links.map((link, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 rounded text-[11px] bg-slate-900 text-slate-300 border border-slate-800"
                >
                  {link.text}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Hero Breakdown */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
          <Layout className="w-3.5 h-3.5 text-amber-400" />
          <span>Hero Architecture</span>
        </div>
        <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-2 text-xs">
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Headline</span>
            <p className="font-semibold text-white mt-0.5 leading-snug">{data.hero.headline}</p>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Subheadline</span>
            <p className="text-slate-300 mt-0.5 line-clamp-2">{data.hero.subheadline}</p>
          </div>
          <div className="flex items-center gap-2 pt-1">
            <span className="px-2 py-1 rounded bg-indigo-950 text-indigo-300 font-medium text-[11px] border border-indigo-800/60">
              Primary: {data.hero.ctaPrimary}
            </span>
            {data.hero.ctaSecondary && (
              <span className="px-2 py-1 rounded bg-slate-900 text-slate-400 font-medium text-[11px] border border-slate-800">
                Secondary: {data.hero.ctaSecondary}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Discovered Content Sections */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
          <Layers className="w-3.5 h-3.5 text-emerald-400" />
          <span>Discovered Sections ({data.sections.length})</span>
        </div>
        <div className="space-y-2">
          {data.sections.map((sec, idx) => (
            <div
              key={idx}
              className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 text-xs flex items-center justify-between"
            >
              <div>
                <p className="font-semibold text-white capitalize">{sec.title || sec.type}</p>
                <p className="text-[11px] text-slate-400 line-clamp-1">{sec.subtitle || `${sec.items?.length || 0} modular items`}</p>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-slate-900 text-slate-400 uppercase font-mono">
                {sec.type}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
