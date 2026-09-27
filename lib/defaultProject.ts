import { FALLBACK_PRESET_DATA } from './presets';
import { getPresetHtml } from './presetHtml';
import { ClonedProject } from './types';

export function createInitialStripeProject(): ClonedProject {
  const scrapedData = FALLBACK_PRESET_DATA['stripe'];
  const html = getPresetHtml('stripe', scrapedData);
  const reactJsx = `'use client';

import React, { useState } from 'react';
import { ArrowRight, CreditCard, Shield, Zap, Check } from 'lucide-react';

export default function StripeFrontend() {
  return (
    <div className="min-h-screen bg-[#0A2540] text-white selection:bg-[#635BFF] selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#0A2540]/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <span className="text-2xl font-black tracking-tighter text-white">stripe</span>
            <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-300">
              <a href="#products" className="hover:text-white transition">Products</a>
              <a href="#solutions" className="hover:text-white transition">Solutions</a>
              <a href="#developers" className="hover:text-white transition">Developers</a>
              <a href="#pricing" className="hover:text-white transition">Pricing</a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-sm font-semibold text-slate-300 hover:text-white">Sign in</button>
            <button className="text-sm font-bold px-5 py-2.5 rounded-full bg-[#635BFF] text-white shadow-lg shadow-[#635BFF]/30">Contact sales →</button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-20 pb-28 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#635BFF]/20 text-[#00D4FF] border border-[#635BFF]/40">
            <span>Announcing Stripe Sessions 2026</span>
          </div>
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight leading-[1.08]">
            Financial infrastructure for the internet
          </h1>
          <p className="text-lg text-slate-300 max-w-xl">
            Millions of companies of all sizes—from startups to Fortune 500s—use Stripe’s software and APIs to accept payments, send payouts, and manage their businesses online.
          </p>
          <div className="flex gap-4 pt-2">
            <button className="px-7 py-3.5 rounded-full bg-[#635BFF] font-bold text-sm shadow-xl shadow-[#635BFF]/40">Start now →</button>
            <button className="px-7 py-3.5 rounded-full bg-white/10 border border-white/20 font-bold text-sm">Contact sales</button>
          </div>
        </div>
      </section>
    </div>
  );
}`;

  return {
    id: 'stripe-initial-project',
    originalUrl: 'https://stripe.com',
    siteTitle: scrapedData.title,
    createdAt: Date.now(),
    currentVersion: 0,
    scrapedData,
    code: {
      html,
      reactJsx,
    },
    designTokens: {
      primaryColor: '#635BFF',
      accentColor: '#00D4FF',
      backgroundColor: '#0A2540',
      textColor: '#FFFFFF',
      borderRadius: '0.75rem',
      fontFamily: 'Plus Jakarta Sans, sans-serif',
      isDarkMode: true,
    },
    logs: [
      {
        id: 'init-1',
        stage: 'inspect',
        message: 'Live scraper initialized for benchmark: https://stripe.com',
        timestamp: Date.now() - 3000,
        type: 'info',
      },
      {
        id: 'init-2',
        stage: 'extract',
        message: 'Extracted brand colors: Stripe Indigo (#635BFF), Cyan Glow (#00D4FF), Dark Navy (#0A2540)',
        timestamp: Date.now() - 2000,
        type: 'success',
      },
      {
        id: 'init-3',
        stage: 'synthesis',
        message: 'Synthesized production-ready HTML + Tailwind and React JSX components with Gemini 3.8 Flash',
        timestamp: Date.now() - 1000,
        type: 'success',
      },
      {
        id: 'init-4',
        stage: 'verify',
        message: 'Reconstructed frontend loaded and verified in sandbox preview.',
        timestamp: Date.now(),
        type: 'success',
      },
    ],
    versions: [
      {
        version: 0,
        instruction: 'Initial Frontend Clone (Stripe)',
        timestamp: Date.now(),
        explanation: 'Initial synthesis of Stripe fintech architecture with dynamic mesh gradient, payment preview, and modular product cards.',
        html,
        reactJsx,
      },
    ],
  };
}
