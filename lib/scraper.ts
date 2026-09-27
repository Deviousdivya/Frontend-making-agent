import * as cheerio from 'cheerio';
import { WebsiteScrapedData, ExtractedColor, SectionDescriptor } from './types';
import { FALLBACK_PRESET_DATA } from './presets';

export function normalizeUrl(input: string): string {
  let trimmed = input.trim();
  if (!trimmed) return 'https://stripe.com';
  if (!/^https?:\/\//i.test(trimmed)) {
    trimmed = 'https://' + trimmed;
  }
  return trimmed;
}

export function detectPresetKey(url: string): string | null {
  const lower = url.toLowerCase();
  if (lower.includes('stripe.com')) return 'stripe';
  if (lower.includes('linear.app')) return 'linear';
  if (lower.includes('airbnb.com')) return 'airbnb';
  if (lower.includes('vercel.com')) return 'vercel';
  return null;
}

export async function scrapeWebsite(targetUrl: string): Promise<WebsiteScrapedData> {
  const normalized = normalizeUrl(targetUrl);
  const presetKey = detectPresetKey(normalized);

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8500);

    const response = await fetch(normalized, {
      method: 'GET',
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
      },
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const html = await response.text();
    if (!html || html.length < 200) {
      throw new Error('Received empty or incomplete HTML payload');
    }

    const $ = cheerio.load(html);

    // Extract stylesheets to preserve fonts and external styles
    const extractedStylesheets: string[] = [];
    $('link[rel="stylesheet"]').each((_, el) => {
      const href = $(el).attr('href');
      if (href) {
        try {
          const resolved = new URL(href, normalized).toString();
          extractedStylesheets.push(resolved);
        } catch {
          // ignore invalid urls
        }
      }
    });

    // Create a cleaned HTML snippet of header and main/body for exact structural cloning
    const clone$ = cheerio.load(html);
    clone$('script, noscript, iframe, style, svg, object, embed, video, audio, canvas').remove();
    const cleanHeader = clone$('header').html() || '';
    const cleanMain = clone$('main').html() || clone$('body').html() || '';
    const rawClean = (cleanHeader + '\n' + cleanMain).replace(/\s+/g, ' ').slice(0, 14000);

    // Metadata extraction
    const title =
      $('title').first().text().trim() ||
      $('meta[property="og:title"]').attr('content')?.trim() ||
      $('meta[name="twitter:title"]').attr('content')?.trim() ||
      new URL(normalized).hostname;

    const description =
      $('meta[name="description"]').attr('content')?.trim() ||
      $('meta[property="og:description"]').attr('content')?.trim() ||
      $('meta[name="twitter:description"]').attr('content')?.trim() ||
      'Modern web application frontend';

    const ogImage =
      $('meta[property="og:image"]').attr('content') ||
      $('meta[name="twitter:image"]').attr('content') ||
      undefined;

    const favicon =
      $('link[rel="icon"]').attr('href') ||
      $('link[rel="shortcut icon"]').attr('href') ||
      '/favicon.ico';

    // Theme color
    const themeColorMeta = $('meta[name="theme-color"]').attr('content');

    // Headings
    const rawHeadings: string[] = [];
    $('h1, h2, h3').each((_, el) => {
      const txt = $(el).text().replace(/\s+/g, ' ').trim();
      if (txt && txt.length > 2 && txt.length < 120 && !rawHeadings.includes(txt)) {
        rawHeadings.push(txt);
      }
    });

    // Buttons
    const buttonTexts: string[] = [];
    $('button, a[role="button"], a.btn, a[class*="button"], a[class*="btn"]').each((_, el) => {
      const txt = $(el).text().replace(/\s+/g, ' ').trim();
      if (txt && txt.length > 1 && txt.length < 35 && !buttonTexts.includes(txt)) {
        buttonTexts.push(txt);
      }
    });

    // Brand Name
    const parsedUrl = new URL(normalized);
    const domainHost = parsedUrl.hostname.replace(/^www\./, '').split('.')[0];
    const brandFromNav = $('header a').first().text().trim();
    const brandName =
      brandFromNav && brandFromNav.length < 25
        ? brandFromNav
        : domainHost.charAt(0).toUpperCase() + domainHost.slice(1);

    // Nav Links
    const links: Array<{ text: string; href: string }> = [];
    $('header nav a, nav a').each((_, el) => {
      const linkText = $(el).text().trim();
      const href = $(el).attr('href') || '#';
      if (
        linkText &&
        linkText.length > 1 &&
        linkText.length < 25 &&
        !links.some((l) => l.text.toLowerCase() === linkText.toLowerCase())
      ) {
        links.push({ text: linkText, href });
      }
    });

    // Hero Section
    const h1 = $('h1').first().text().replace(/\s+/g, ' ').trim();
    let heroSubtitle = '';
    const h1Parent = $('h1').first().parent();
    heroSubtitle =
      h1Parent.find('p').first().text().replace(/\s+/g, ' ').trim() ||
      $('header p, main p').first().text().replace(/\s+/g, ' ').trim() ||
      description;

    const ctaPrimary = buttonTexts[0] || 'Get Started';
    const ctaSecondary = buttonTexts[1] || 'Learn More';

    // Sections
    const sections: SectionDescriptor[] = [];
    let sectionIdx = 1;

    $('section, div[id*="feature"], div[class*="feature"], div[class*="pricing"]').each((_, sec) => {
      const secH2 = $(sec).find('h2, h3').first().text().replace(/\s+/g, ' ').trim();
      const secP = $(sec).find('p').first().text().replace(/\s+/g, ' ').trim();

      if (secH2 && secH2.length > 2 && sections.length < 6) {
        let type: SectionDescriptor['type'] = 'features';
        const lowerH2 = secH2.toLowerCase();
        if (lowerH2.includes('price') || lowerH2.includes('plan')) type = 'pricing';
        else if (lowerH2.includes('testimonial') || lowerH2.includes('review') || lowerH2.includes('customer'))
          type = 'testimonials';
        else if (lowerH2.includes('stat') || lowerH2.includes('metric') || lowerH2.includes('number'))
          type = 'stats';
        else if (lowerH2.includes('ready') || lowerH2.includes('get started') || lowerH2.includes('join'))
          type = 'cta';
        else if (lowerH2.includes('faq') || lowerH2.includes('question')) type = 'faq';

        const items: Array<{ title: string; description: string }> = [];
        $(sec)
          .find('li, [class*="card"], [class*="item"]')
          .slice(0, 4)
          .each((_, itemEl) => {
            const iTitle = $(itemEl).find('h3, h4, strong').first().text().trim();
            const iDesc = $(itemEl).find('p').first().text().trim();
            if (iTitle) items.push({ title: iTitle, description: iDesc });
          });

        sections.push({
          id: `sec-${sectionIdx++}`,
          type,
          title: secH2,
          subtitle: secP || undefined,
          items: items.length > 0 ? items : undefined,
        });
      }
    });

    // Detect color palette from style tags & theme meta
    const detectedColors: ExtractedColor[] = [];
    if (themeColorMeta) {
      detectedColors.push({ hex: themeColorMeta, name: 'Brand Theme', role: 'primary' });
    }

    const htmlSnippet = html.slice(0, 50000);
    const hexMatches = htmlSnippet.match(/#([0-9a-fA-F]{6})/g) || [];
    const colorFreq: Record<string, number> = {};
    for (const h of hexMatches) {
      const up = h.toUpperCase();
      if (!['#FFFFFF', '#000000', '#111111', '#222222', '#EEEEEE', '#F3F4F6'].includes(up)) {
        colorFreq[up] = (colorFreq[up] || 0) + 1;
      }
    }
    const topHexes = Object.entries(colorFreq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([hex]) => hex);

    if (topHexes.length > 0 && !detectedColors.some((c) => c.hex === topHexes[0])) {
      detectedColors.push({ hex: topHexes[0], name: 'Accent', role: 'primary' });
    }
    if (topHexes.length > 1) {
      detectedColors.push({ hex: topHexes[1], name: 'Secondary', role: 'secondary' });
    }

    // Determine theme
    const isDark =
      html.includes('dark') ||
      html.includes('bg-slate-900') ||
      html.includes('bg-[#0') ||
      html.includes('color-scheme: dark');

    return {
      url: targetUrl,
      normalizedUrl: normalized,
      title: title || 'Live Target Website',
      description: description || 'Recreated frontend web interface',
      favicon,
      ogImage,
      theme: isDark ? 'dark' : 'light',
      detectedColors:
        detectedColors.length > 0
          ? detectedColors
          : [
              { hex: '#3B82F6', name: 'Primary Blue', role: 'primary' },
              { hex: '#1E293B', name: 'Navy Slate', role: 'background' },
              { hex: '#10B981', name: 'Emerald Accent', role: 'accent' },
            ],
      navigation: {
        brandName,
        brandTagline: 'Web Experience',
        links:
          links.length > 0
            ? links.slice(0, 6)
            : [
                { text: 'Features', href: '#features' },
                { text: 'Solutions', href: '#solutions' },
                { text: 'Pricing', href: '#pricing' },
                { text: 'Resources', href: '#resources' },
              ],
        actions: [
          { text: buttonTexts[buttonTexts.length - 2] || 'Sign In', variant: 'secondary' },
          { text: buttonTexts[buttonTexts.length - 1] || 'Get Started', variant: 'primary' },
        ],
      },
      hero: {
        headline: h1 || title || 'Next Generation Digital Experience',
        subheadline: heroSubtitle || description || 'Transforming web interfaces with high fidelity synthesis.',
        badgeText: 'New Release 2026',
        ctaPrimary,
        ctaSecondary,
        visualDescription: 'Interactive modern dashboard preview with live metric cards and responsive controls',
      },
      sections: sections.length > 0 ? sections : [
        {
          id: 'features',
          type: 'features',
          title: 'Core Platform Capabilities',
          subtitle: 'Engineered for exceptional velocity, reliability, and precision.',
          items: [
            { title: 'High Performance', description: 'Optimized rendering and instant load times.' },
            { title: 'Modular Architecture', description: 'Composable components designed for scale.' },
            { title: 'Modern Visuals', description: 'Crafted typography, fluid spacing, and subtle micro-interactions.' },
          ],
        },
      ],
      typography: {
        headingFont: 'system-ui, -apple-system, sans-serif',
        bodyFont: 'system-ui, -apple-system, sans-serif',
      },
      rawHeadings: rawHeadings.slice(0, 10),
      buttonTexts: buttonTexts.slice(0, 8),
      sourceType: 'live_scrape',
      summary: `Live scraped frontend structure for ${brandName}. Extracted ${rawHeadings.length} headings and ${links.length} navigation anchors.`,
      cleanHtmlSnippet: rawClean,
      extractedStylesheets: extractedStylesheets.slice(0, 5),
    };
  } catch (error: any) {
    console.warn(`Scrape error for ${normalized} (${error.message}). Checking preset fallback...`);

    if (presetKey && FALLBACK_PRESET_DATA[presetKey]) {
      return {
        ...FALLBACK_PRESET_DATA[presetKey],
        sourceType: 'fallback_preset',
        summary: `Loaded high-fidelity blueprint for ${FALLBACK_PRESET_DATA[presetKey].navigation.brandName} (fallback due to target site bot-protection).`,
      };
    }

    // Heuristic fallback for arbitrary custom URLs
    const parsed = new URL(normalized);
    const domain = parsed.hostname.replace(/^www\./, '');
    const brandName = domain.split('.')[0].toUpperCase();

    return {
      url: targetUrl,
      normalizedUrl: normalized,
      title: `${brandName} - Modern Digital Platform`,
      description: `Official web presence and application frontend for ${domain}.`,
      theme: 'dark',
      detectedColors: [
        { hex: '#6366F1', name: 'Indigo Accent', role: 'primary' },
        { hex: '#0F172A', name: 'Slate Deep', role: 'background' },
        { hex: '#38BDF8', name: 'Sky Cyan', role: 'accent' },
      ],
      navigation: {
        brandName,
        links: [
          { text: 'Features', href: '#features' },
          { text: 'Product', href: '#product' },
          { text: 'Solutions', href: '#solutions' },
          { text: 'Company', href: '#company' },
        ],
        actions: [
          { text: 'Log in', variant: 'secondary' },
          { text: 'Get Started', variant: 'primary' },
        ],
      },
      hero: {
        headline: `Modern software infrastructure for ${brandName}`,
        subheadline: `Accelerate your product delivery, scale operations, and deliver world-class digital experiences with ${domain}.`,
        badgeText: 'Version 2.0 Released',
        ctaPrimary: 'Explore Platform',
        ctaSecondary: 'Read Documentation',
      },
      sections: [
        {
          id: 'features',
          type: 'features',
          title: 'Engineered for Unmatched Velocity',
          subtitle: 'Everything your team needs to build, deploy, and scale.',
          items: [
            { title: 'Global Scale', description: 'Zero-latency global distribution network.' },
            { title: 'Enterprise Security', description: 'End-to-end encryption with automated compliance.' },
            { title: 'Developer First', description: 'APIs, SDKs, and CLI tools built for modern teams.' },
          ],
        },
      ],
      typography: {
        headingFont: 'Inter, system-ui, sans-serif',
        bodyFont: 'Inter, system-ui, sans-serif',
      },
      rawHeadings: [`Modern software infrastructure for ${brandName}`, 'Engineered for Unmatched Velocity'],
      buttonTexts: ['Explore Platform', 'Read Documentation', 'Get Started'],
      sourceType: 'ai_synthesized',
      summary: `Synthesized structural architecture for ${domain} (${brandName}). Ready for AI generation.`,
    };
  }
}
