import { NextRequest, NextResponse } from 'next/server';
import { scrapeWebsite } from '@/lib/scraper';
import { AgentLog } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { url } = body;

    if (!url || typeof url !== 'string') {
      return NextResponse.json({ error: 'Valid URL is required.' }, { status: 400 });
    }

    const logs: AgentLog[] = [
      {
        id: 'log-1',
        stage: 'inspect',
        message: `Resolving protocol and initiating live scraper for ${url}`,
        timestamp: Date.now(),
        type: 'info',
      },
    ];

    const scrapedData = await scrapeWebsite(url);

    logs.push({
      id: 'log-2',
      stage: 'extract',
      message: `Parsed DOM hierarchy: Found ${scrapedData.rawHeadings.length} headings, ${scrapedData.navigation.links.length} nav links, and ${scrapedData.sections.length} major sections.`,
      timestamp: Date.now(),
      type: 'success',
    });

    logs.push({
      id: 'log-3',
      stage: 'architecture',
      message: `Extracted design system: Theme (${scrapedData.theme}), Primary brand color (${scrapedData.detectedColors[0]?.hex || 'Default'}).`,
      timestamp: Date.now(),
      type: 'info',
    });

    return NextResponse.json({ data: scrapedData, logs });
  } catch (err: any) {
    console.error('API /api/agent/scrape error:', err);
    return NextResponse.json(
      { error: err?.message || 'Failed to analyze website.' },
      { status: 500 }
    );
  }
}
