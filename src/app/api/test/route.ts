import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    message: 'API测试成功',
    timestamp: new Date().toISOString(),
    env: {
      hasApiKey: !!process.env.QWEN_API_KEY,
      baseUrl: process.env.QWEN_BASE_URL || 'https://api.flock.io/v1'
    }
  });
}
