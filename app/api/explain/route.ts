import { aiModel } from "@/lib/ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { question, solution } = await req.json();

    const prompt = `
Explain this JEE Main question step by step:

Question: ${question}
Solution: ${solution ? solution : "No provided solution, deduce it."}

Also include:
- concept used
- shortcut
- pattern type
    `;

    const result = await aiModel.generateContent(prompt);
    const explanation = result.response.text();

    return NextResponse.json({ explanation });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
