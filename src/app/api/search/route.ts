import { NextRequest, NextResponse } from 'next/server';
import { dashscopeAPI } from '@/lib/dashscope';

export async function POST(req: NextRequest) {
  try {
    const { query, enableWebSearch = false, conversationHistory = [], enableThinking = false } = await req.json();

    if (!query || typeof query !== 'string') {
      return NextResponse.json(
        { error: 'Query cannot be empty' },
        { status: 400 }
      );
    }

    if (query.length > 1000) {
      return NextResponse.json(
        { error: 'Query too long, please keep it under 1000 characters' },
        { status: 400 }
      );
    }

    // 检查API密钥
    const apiKey = process.env.DASHSCOPE_API_KEY;
    
    console.log('DashScope API Key:', apiKey ? 'Found' : 'Missing');

    const systemPrompt = `You are Skr.AI, an intelligent AI search assistant powered by Alibaba Cloud DashScope. You have access to real-time web search capabilities.

Guidelines:
1. Provide accurate, up-to-date information using web search when needed
2. Be concise but comprehensive
3. Use natural language
4. If you need real-time information, use your search capabilities
5. Always be helpful and informative

Answer:`;

    const messages = [
      {
        role: 'system' as const,
        content: systemPrompt
      },
      ...conversationHistory,
      {
        role: 'user' as const,
        content: query
      }
    ];

    // 使用百炼API调用
    try {
      const result = await dashscopeAPI.generateText(
        messages,
        enableThinking ? 'qwen-plus' : 'qwen-plus',
        0.7,
        1000,
        enableWebSearch
      );
      
      return NextResponse.json({
        result: result.trim(),
        query,
        timestamp: new Date().toISOString()
      });

    } catch (apiError) {
      console.error('DashScope API Error:', apiError);
      
      // 如果API调用失败，使用备用回答
      const fallbackAnswers: { [key: string]: string } = {
        'hello': 'Hello! How can I help you today?',
        'hi': 'Hi there! What would you like to know?',
        'what is blockchain': 'Blockchain is a distributed ledger technology that links data blocks in chronological order through cryptographic methods, forming an immutable data chain.',
        'artificial intelligence': 'Artificial Intelligence (AI) is a branch of computer science aimed at creating systems capable of performing tasks that typically require human intelligence.',
        'machine learning': 'Machine learning is a subfield of artificial intelligence that enables computer systems to automatically learn and improve from data without explicit programming.'
      };

      const result = fallbackAnswers[query.toLowerCase()] || `I'd be happy to help with "${query}". However, I'm currently experiencing some technical difficulties. Please try again in a moment.`;

      return NextResponse.json({
        result: result.trim(),
        query,
        timestamp: new Date().toISOString()
      });
    }

  } catch (error) {
    console.error('Search API error:', error);
    
    // Return different error messages based on error type
    if (error instanceof Error) {
      if (error.message.includes('API error')) {
        return NextResponse.json(
          { error: 'AI service temporarily unavailable, please try again later' },
          { status: 503 }
        );
      }
      if (error.message.includes('API configuration error')) {
        return NextResponse.json(
          { error: 'Service configuration error, please contact administrator' },
          { status: 500 }
        );
      }
    }

    return NextResponse.json(
      { error: 'Search service temporarily unavailable, please try again later' },
      { status: 500 }
    );
  }
}