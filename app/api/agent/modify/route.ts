import { NextRequest, NextResponse } from 'next/server';
import { modifyFrontend } from '@/lib/synthesizer';
import { AgentLog } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { currentHtml, currentReactJsx, instruction, history } = body;

    if (!instruction || typeof instruction !== 'string') {
      return NextResponse.json({ error: 'Instruction string is required.' }, { status: 400 });
    }

    const logs: AgentLog[] = [
      {
        id: `mod-1-${Date.now()}`,
        stage: 'modify',
        message: `Analyzing refinement instruction: "${instruction}"`,
        timestamp: Date.now(),
        type: 'info',
      },
    ];

    const result = await modifyFrontend(
      currentHtml || '',
      currentReactJsx || '',
      instruction,
      history || []
    );

    logs.push({
      id: `mod-2-${Date.now()}`,
      stage: 'verify',
      message: `Modification synthesized: ${result.explanation}`,
      timestamp: Date.now(),
      type: 'success',
    });

    return NextResponse.json({
      html: result.html,
      reactJsx: result.reactJsx,
      explanation: result.explanation,
      logs,
    });
  } catch (err: any) {
    console.error('API /api/agent/modify error:', err);
    return NextResponse.json(
      { error: err?.message || 'Modification failed.' },
      { status: 500 }
    );
  }
}
