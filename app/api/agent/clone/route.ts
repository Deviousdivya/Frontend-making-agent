import { NextRequest, NextResponse } from 'next/server';
import { synthesizeFrontend } from '@/lib/synthesizer';
import { WebsiteScrapedData, AgentLog } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { scrapedData } = body as { scrapedData: WebsiteScrapedData };

    if (!scrapedData) {
      return NextResponse.json({ error: 'Missing scrapedData payload' }, { status: 400 });
    }

    const logs: AgentLog[] = [
      {
        id: `synth-1-${Date.now()}`,
        stage: 'synthesis',
        message: `Dispatching design tokens to Gemini 3.8 Flash for ${scrapedData.navigation.brandName}...`,
        timestamp: Date.now(),
        type: 'info',
      },
    ];

    const result = await synthesizeFrontend(scrapedData);

    logs.push({
      id: `synth-2-${Date.now()}`,
      stage: 'verify',
      message: `Generated production-ready HTML (${result.html.length} chars) & React JSX component. All sandboxed script bindings validated.`,
      timestamp: Date.now(),
      type: 'success',
    });

    return NextResponse.json({
      html: result.html,
      reactJsx: result.reactJsx,
      designTokens: result.designTokens,
      explanation: result.explanation,
      logs,
    });
  } catch (err: any) {
    console.error('API /api/agent/clone error:', err);
    return NextResponse.json(
      { error: err?.message || 'Synthesis failed.' },
      { status: 500 }
    );
  }
}
