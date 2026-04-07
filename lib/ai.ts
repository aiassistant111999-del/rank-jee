import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.GEMINI_API_KEY!;

if (!apiKey) {
  throw new Error('Google AI Studio API key is missing!');
}

const genAI = new GoogleGenerativeAI(apiKey);

export const aiModel = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });

// Centralized helper for our specific agentic architecture
export async function callAI(prompt: string) {
  const result = await aiModel.generateContent(prompt);
  return result.response.text();
}
