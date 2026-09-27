import { ai } from './gemini';
import { WebsiteScrapedData } from './types';
import { getPresetHtml } from './presetHtml';
import { detectPresetKey } from './scraper';

export interface GenerationResult {
  html: string;
  reactJsx: string;
  designTokens: {
    primaryColor: string;
    accentColor: string;
    backgroundColor: string;
    textColor: string;
    borderRadius: string;
    fontFamily: string;
    isDarkMode: boolean;
  };
  explanation: string;
}

function cleanAndParseJson(rawText: string): any {
  if (!rawText) return null;
  let text = rawText.trim();
  // Strip markdown code fences if wrapped in ```json or ```
  if (text.startsWith('```json')) {
    text = text.slice(7);
  } else if (text.startsWith('```')) {
    text = text.slice(3);
  }
  if (text.endsWith('```')) {
    text = text.slice(0, -3);
  }
  text = text.trim();

  try {
    return JSON.parse(text);
  } catch (err) {
    // Attempt to extract the first balanced JSON object
    const start = text.indexOf('{');
    const end = text.lastIndexOf('}');
    if (start !== -1 && end !== -1 && end > start) {
      try {
        return JSON.parse(text.substring(start, end + 1));
      } catch (innerErr) {
        console.warn('Inner JSON extraction failed:', innerErr);
      }
    }
    return null;
  }
}

export async function synthesizeFrontend(data: WebsiteScrapedData): Promise<GenerationResult> {
  const isDark = data.theme === 'dark';
  const primaryColor = data.detectedColors[0]?.hex || (isDark ? '#6366F1' : '#2563EB');
  const accentColor = data.detectedColors[1]?.hex || '#06B6D4';
  const bgColor = isDark ? '#0F172A' : '#FFFFFF';
  const textColor = isDark ? '#F8FAFC' : '#0F172A';

  const presetKey = detectPresetKey(data.url);
  const curatedHtml = presetKey ? getPresetHtml(presetKey, data) : '';

  const systemPrompt = `You are a Principal Frontend Architect and Pixel-Fidelity Clone Specialist.
Your mission is to take an extracted website architecture (or live HTML snippet, headings, nav structure, brand colors, and button copy) and REPRODUCE AN EXACT, HIGH-CRAFT FRONTEND RECREATION in clean HTML5 + Tailwind CSS.

ACCURACY RULES:
1. EXACT STRUCTURAL FIDELITY:
   - The header must match the real site: Brand logo/name, actual navigation links, and exact CTA button labels (e.g. "Start now", "Log in", "Sign up").
   - The hero section MUST use the exact primary headline, subheadline, and badges discovered on the site.
   - Recreate the exact layout patterns: If it has terminal windows, grid cards, pricing tables, or floating search widgets, reconstruct them faithfully with modern Tailwind CSS.
2. COLOR & THEME EXACTNESS:
   - Use the extracted brand colors directly in Tailwind classes and inline styles (e.g. primary brand hex, secondary glow, background theme).
   - If dark mode is detected, use the dark palette with subtle borders (rgba(255,255,255,0.08) or slate-800) and glowing accents.
3. INTERACTIVITY:
   - Include inline Vanilla JavaScript for all interactive controls (e.g. mobile nav toggle, billing monthly/annual switch, search tabs, FAQ accordions).
4. COMPLETENESS:
   - Must be a fully standalone HTML document starting with <!DOCTYPE html>, including <script src="https://cdn.tailwindcss.com"></script>, Google Fonts, and modern inline SVGs.
   - Do NOT output placeholder lorem ipsum; use the actual headings, section descriptions, and extracted microcopy.
5. Return JSON in the exact format:
{
  "html": "<!DOCTYPE html>...full standalone html code...",
  "reactJsx": "import React, { useState } from 'react';\\n\\nexport default function RecreatedPage() { ... full component ... }",
  "explanation": "Short 2-sentence description of the layout reproduction and fidelity choices."
}`;

  const userPrompt = `Recreate the frontend UI with maximum visual and structural fidelity to the target URL:
Target URL: ${data.url}
Brand / Title: ${data.title}
Theme: ${data.theme}
Brand Colors: ${JSON.stringify(data.detectedColors)}
Navigation Structure: ${JSON.stringify(data.navigation)}
Hero Architecture: ${JSON.stringify(data.hero)}
Discovered Sections: ${JSON.stringify(data.sections)}
Raw Headings from DOM: ${data.rawHeadings.join(' | ')}
Extracted Button CTAs: ${data.buttonTexts.join(', ')}
${data.cleanHtmlSnippet ? `Clean DOM snippet of target site:\n${data.cleanHtmlSnippet.slice(0, 7000)}` : ''}

Synthesize a responsive, high-craft, pixel-accurate recreation of this website.
Output JSON only.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
      },
    });

    const text = response.text || '';
    const parsed = cleanAndParseJson(text);

    const finalHtml = parsed?.html || curatedHtml || generateFallbackHtml(data);
    const finalReact = parsed?.reactJsx || generateFallbackReact(data);

    return {
      html: finalHtml,
      reactJsx: finalReact,
      designTokens: {
        primaryColor,
        accentColor,
        backgroundColor: bgColor,
        textColor,
        borderRadius: '0.75rem',
        fontFamily: data.typography.headingFont || 'Inter, sans-serif',
        isDarkMode: isDark,
      },
      explanation:
        parsed?.explanation ||
        `Synthesized full responsive frontend for ${data.navigation.brandName} matching extracted design tokens and visual hierarchy.`,
    };
  } catch (error: any) {
    console.warn('Gemini synthesis fallback invoked:', error?.message);
    return {
      html: curatedHtml || generateFallbackHtml(data),
      reactJsx: generateFallbackReact(data),
      designTokens: {
        primaryColor,
        accentColor,
        backgroundColor: bgColor,
        textColor,
        borderRadius: '0.75rem',
        fontFamily: 'Inter, sans-serif',
        isDarkMode: isDark,
      },
      explanation: `Synthesized responsive frontend for ${data.navigation.brandName} with interactive components and custom brand palette.`,
    };
  }
}

export async function modifyFrontend(
  currentHtml: string,
  currentReactJsx: string,
  instruction: string,
  history: Array<{ instruction: string; explanation: string }>
): Promise<{ html: string; reactJsx: string; explanation: string }> {
  const systemPrompt = `You are an expert Frontend AI Modification Agent.
Your task is to modify existing frontend code (HTML with Tailwind CSS and React JSX) based on natural-language user instructions.

Common instructions you MUST handle with precision:
- "Change the primary color to blue / red / purple / green / dark": update Tailwind color classes and inline hex styles.
- "Add a testimonials section": insert an authentic, beautifully styled testimonials grid or carousel with quotes, avatars, ratings, and authors.
- "Replace the hero section with a bakery hero": completely replace the hero headline, subtitle, CTAs, badges, and background to represent an artisanal bakery with mouthwatering headlines, fresh pastry highlights, and order buttons.
- "Make the navbar sticky": add "sticky top-0 z-50 backdrop-blur-md bg-opacity-80" or equivalent to the <header>/<nav>.
- "Remove the pricing section": accurately find and remove the pricing section and its navigation anchor.
- "Add dark mode toggle": add an interactive toggle button with javascript that switches dark/light classes.
- Or any other custom instruction!

CRITICAL REQUIREMENTS:
1. Always preserve the full, standalone, executable nature of the HTML document (with <!DOCTYPE html>, Tailwind CDN, and interactive JavaScript).
2. Apply the requested modification cleanly without breaking existing layout or responsiveness.
3. Update both the standalone HTML and the React JSX.
4. Output valid JSON in the format:
{
  "html": "<!DOCTYPE html>...",
  "reactJsx": "...",
  "explanation": "Clear 1-2 sentence description of the exact changes applied."
}`;

  const prompt = `Current instruction to execute: "${instruction}"

Previous modification history:
${history.map((h, i) => `${i + 1}. "${h.instruction}" -> ${h.explanation}`).join('\n') || 'None'}

Current HTML code:
\`\`\`html
${currentHtml.slice(0, 16000)}
\`\`\`

Current React JSX code:
\`\`\`jsx
${currentReactJsx.slice(0, 8000)}
\`\`\`

Apply the instruction carefully. Return the modified JSON with the full updated html, reactJsx, and explanation.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
      },
    });

    const parsed = cleanAndParseJson(response.text || '');
    if (!parsed || !parsed.html) {
      throw new Error('Incomplete response from AI generator');
    }
    return {
      html: parsed.html,
      reactJsx: parsed.reactJsx || currentReactJsx,
      explanation: parsed.explanation || `Successfully applied modification: "${instruction}".`,
    };
  } catch (error: any) {
    console.error('Gemini modification error:', error);
    // Apply client-side heuristic patch if Gemini call fails
    const patched = applyHeuristicModification(currentHtml, instruction);
    return {
      html: patched.html,
      reactJsx: currentReactJsx,
      explanation: patched.explanation,
    };
  }
}

function applyHeuristicModification(html: string, instruction: string): { html: string; explanation: string } {
  const lower = instruction.toLowerCase();
  let modified = html;
  let explanation = `Applied heuristic update for "${instruction}".`;

  if (lower.includes('blue')) {
    modified = modified.replace(/bg-indigo-600|bg-purple-600|bg-rose-600|bg-violet-600/g, 'bg-blue-600');
    modified = modified.replace(/text-indigo-600|text-purple-600|text-rose-600/g, 'text-blue-600');
    explanation = 'Changed primary theme accent colors to vibrant blue.';
  } else if (lower.includes('sticky')) {
    modified = modified.replace(/<header class="/i, '<header class="sticky top-0 z-50 backdrop-blur-md ');
    explanation = 'Made navigation bar sticky with blurred backdrop.';
  } else if (lower.includes('remove') && lower.includes('pricing')) {
    modified = modified.replace(/<section[^>]*id=["']pricing["'][\s\S]*?<\/section>/i, '');
    explanation = 'Removed pricing section from layout.';
  }

  return { html: modified, explanation };
}

export function generateFallbackHtml(data: WebsiteScrapedData): string {
  const isDark = data.theme === 'dark';
  const brand = data.navigation.brandName || 'Brand';
  const primaryColor = data.detectedColors[0]?.hex || '#4F46E5';
  const accentColor = data.detectedColors[1]?.hex || '#06B6D4';

  const navLinks = data.navigation.links
    .map((l) => `<a href="${l.href}" class="text-sm font-medium hover:text-indigo-400 transition-colors">${l.text}</a>`)
    .join('\n');

  const featureCards = (data.sections.find((s) => s.type === 'features')?.items || [
    { title: 'Lightning Fast', description: 'Engineered for sub-millisecond execution and global response times.' },
    { title: 'Secure by Default', description: 'Enterprise-grade encryption and automated compliance safeguards.' },
    { title: 'Scalable Architecture', description: 'Built to effortlessly handle billions of requests without downtime.' },
  ])
    .map(
      (item) => `
    <div class="p-6 rounded-2xl ${isDark ? 'bg-slate-800/60 border border-slate-700/60' : 'bg-white border border-slate-200 shadow-sm'} hover:shadow-lg transition-all duration-300">
      <div class="w-12 h-12 rounded-xl flex items-center justify-center mb-4 font-bold text-white shadow-md" style="background: linear-gradient(135deg, ${primaryColor}, ${accentColor})">
        ✦
      </div>
      <h3 class="text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}">${item.title}</h3>
      <p class="${isDark ? 'text-slate-400' : 'text-slate-600'} text-sm leading-relaxed">${item.description}</p>
    </div>`
    )
    .join('\n');

  return `<!DOCTYPE html>
<html lang="en" class="${isDark ? 'dark' : ''}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${data.title}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Plus Jakarta Sans', sans-serif; }
    .gradient-mesh {
      background: radial-gradient(at 0% 0%, ${primaryColor}22 0px, transparent 50%),
                  radial-gradient(at 100% 100%, ${accentColor}22 0px, transparent 50%);
    }
  </style>
</head>
<body class="${isDark ? 'bg-[#0B0F19] text-slate-100' : 'bg-slate-50 text-slate-900'} antialiased min-h-screen">
  <!-- Navigation -->
  <header class="sticky top-0 z-50 backdrop-blur-md ${isDark ? 'bg-[#0B0F19]/80 border-b border-slate-800' : 'bg-white/80 border-b border-slate-200'}">
    <div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
      <div class="flex items-center gap-8">
        <a href="#" class="flex items-center gap-2 text-xl font-extrabold tracking-tight">
          <span class="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm" style="background: ${primaryColor}">
            ${brand.charAt(0)}
          </span>
          <span>${brand}</span>
        </a>
        <nav class="hidden md:flex items-center gap-6">
          ${navLinks}
        </nav>
      </div>
      <div class="flex items-center gap-4">
        <button class="text-sm font-medium px-4 py-2 rounded-lg hover:opacity-80 transition">
          ${data.navigation.actions[0]?.text || 'Sign in'}
        </button>
        <button class="text-sm font-semibold px-5 py-2.5 rounded-lg text-white shadow-md hover:brightness-110 transition" style="background: ${primaryColor}">
          ${data.navigation.actions[1]?.text || 'Get started'}
        </button>
      </div>
    </div>
  </header>

  <!-- Hero Section -->
  <section class="relative pt-24 pb-20 overflow-hidden gradient-mesh">
    <div class="max-w-5xl mx-auto px-6 text-center">
      ${
        data.hero.badgeText
          ? `<div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-6 ${
              isDark ? 'bg-slate-800/80 text-indigo-300 border border-slate-700' : 'bg-indigo-50 text-indigo-600 border border-indigo-100'
            }">
            <span>★</span>
            <span>${data.hero.badgeText}</span>
          </div>`
          : ''
      }
      <h1 class="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
        ${data.hero.headline}
      </h1>
      <p class="text-lg md:text-xl max-w-2xl mx-auto mb-10 ${isDark ? 'text-slate-400' : 'text-slate-600'} leading-relaxed">
        ${data.hero.subheadline}
      </p>
      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button class="w-full sm:w-auto px-8 py-4 rounded-xl text-white font-bold text-base shadow-xl hover:scale-105 transition transform active:scale-95" style="background: linear-gradient(135deg, ${primaryColor}, ${accentColor})">
          ${data.hero.ctaPrimary}
        </button>
        ${
          data.hero.ctaSecondary
            ? `<button class="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-base border ${
                isDark ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-300 hover:bg-slate-100'
              } transition">
              ${data.hero.ctaSecondary}
            </button>`
            : ''
        }
      </div>
    </div>
  </section>

  <!-- Interactive Features Grid -->
  <section class="py-20 max-w-7xl mx-auto px-6">
    <div class="text-center max-w-3xl mx-auto mb-16">
      <h2 class="text-3xl font-extrabold mb-4">Engineered with Precision</h2>
      <p class="${isDark ? 'text-slate-400' : 'text-slate-600'}">Designed to deliver frictionless performance across every interface.</p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      ${featureCards}
    </div>
  </section>

  <!-- Footer -->
  <footer class="border-t ${isDark ? 'border-slate-800 text-slate-500' : 'border-slate-200 text-slate-500'} py-12">
    <div class="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
      <p>© ${new Date().getFullYear()} ${brand}. All rights reserved.</p>
      <div class="flex gap-6">
        <a href="#" class="hover:underline">Privacy Policy</a>
        <a href="#" class="hover:underline">Terms of Service</a>
        <a href="#" class="hover:underline">Status</a>
      </div>
    </div>
  </footer>
</body>
</html>`;
}

export function generateFallbackReact(data: WebsiteScrapedData): string {
  const brand = data.navigation.brandName || 'Brand';
  return `'use client';

import React, { useState } from 'react';
import { ArrowRight, Check, Sparkles, Shield, Zap, Globe } from 'lucide-react';

export default function RecreatedWebsite() {
  const [activeTab, setActiveTab] = useState('overview');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500 selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/30">
              {brand.charAt(0)}
            </div>
            <span className="font-extrabold text-xl tracking-tight">{brand}</span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            {${JSON.stringify(data.navigation.links)}.map((link, idx) => (
              <a key={idx} href={link.href} className="hover:text-white transition-colors">
                {link.text}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button className="text-sm font-medium text-slate-300 hover:text-white px-3 py-2">
              Sign In
            </button>
            <button className="text-sm font-semibold px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 transition transform active:scale-95">
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative pt-24 pb-20 px-6 text-center max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-8">
          <Sparkles className="w-3.5 h-3.5" />
          <span>${data.hero.badgeText || 'Next Generation Release 2026'}</span>
        </div>
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight mb-8">
          ${data.hero.headline}
        </h1>
        <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          ${data.hero.subheadline}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-bold text-base shadow-xl shadow-indigo-500/25 hover:opacity-95 transition">
            ${data.hero.ctaPrimary}
          </button>
          <button className="w-full sm:w-auto px-8 py-4 rounded-xl border border-slate-700 hover:bg-slate-800 text-white font-semibold transition">
            ${data.hero.ctaSecondary || 'Documentation'}
          </button>
        </div>
      </section>
    </div>
  );
}`;
}
