import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

// Supabase 무료 플랜은 7일간 요청이 없으면 프로젝트를 일시정지한다.
// Vercel Cron이 이 엔드포인트를 주기적으로 호출해 가벼운 쿼리로 DB를 깨운다.
export async function GET() {
  try {
    const rows = await query<{ now: string }>('SELECT NOW() as now');
    return NextResponse.json({
      status: 'ok',
      db: 'connected',
      time: rows[0]?.now ?? null,
    });
  } catch (error) {
    console.error('Health check failed:', error);
    return NextResponse.json(
      {
        status: 'error',
        db: 'disconnected',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 503 }
    );
  }
}
