import { NextResponse } from 'next/server';
import { generateSimpleText } from '@/services/gemini';

export async function GET() {
  try {
    const prompt = "Say: Hello from Gemini 2.5 Flash! This is a test.";
    const result = await generateSimpleText(prompt);
    
    return NextResponse.json({ success: true, message: result });
  } catch (error) {
    console.error("Test Route Error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to communicate with Gemini" },
      { status: 500 }
    );
  }
}
