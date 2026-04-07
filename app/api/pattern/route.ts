import { aiModel } from "@/lib/ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { question } = await req.json();

    const prompt = `
Analyze this JEE question:

${question}

Tell:
- pattern type
- frequency in exam
- difficulty level
    `;

    const result = await aiModel.generateContent(prompt);
    const insight = result.response.text();

    return NextResponse.json({ insight });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
