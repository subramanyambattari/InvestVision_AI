import { NextRequest } from "next/server";
import { geminiModel } from "@/lib/langchain/llm";
import { successResponse, errorResponse } from "@/lib/api-response";
import { HumanMessage, SystemMessage, AIMessage } from "@langchain/core/messages";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, history, context } = body;

    if (!message) {
      return errorResponse("Message is required", 400);
    }

    const messages = [];

    // 1. System instruction
    let systemPrompt = `You are InvestVision Pro's institutional-grade InvestVision Analyst assistant. 
Your purpose is to assist users with stock analysis, financial queries, SWOT details, and general investment research. 
Keep your answers professional, direct, analytical, and concise. Avoid disclaimers about not giving financial advice on every single message.`;

    if (context) {
      systemPrompt += `\n\nActive Stock Context:\n` + JSON.stringify({
        companyName: context.companyName,
        ticker: context.ticker,
        industry: context.industry,
        price: context.price,
        score: context.investmentScore,
        recommendation: context.recommendation,
        strengths: context.strengths?.slice(0, 3),
        weaknesses: context.weaknesses?.slice(0, 3),
        opportunities: context.opportunities?.slice(0, 3),
        threats: context.threats?.slice(0, 3),
        risks: context.risks?.slice(0, 3)
      }, null, 2);
    }

    messages.push(new SystemMessage(systemPrompt));

    // 2. Chat history (last 6 messages to keep context short and fast)
    if (Array.isArray(history)) {
      const recentHistory = history.slice(-6);
      for (const msg of recentHistory) {
        if (msg.sender === "user") {
          messages.push(new HumanMessage(msg.text));
        } else {
          messages.push(new AIMessage(msg.text));
        }
      }
    }

    // 3. Current user question
    messages.push(new HumanMessage(message));

    // 4. Call LLM (swapped to Groq Llama 3.3 for lightning speed)
    const response = await geminiModel.invoke(messages);
    const replyText = typeof response.content === "string" ? response.content : (response.content as any)?.text || "";

    return successResponse({ text: replyText });
  } catch (error) {
    console.error("[POST /api/copilot Error]:", error);
    return errorResponse("Failed to generate copilot response", 500);
  }
}
