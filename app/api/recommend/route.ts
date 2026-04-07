import { supabase } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { userId } = await req.json();

    // Query attempts to deduce weakest topic
    // Since SQL schema tracks attempts, we will find chapters where is_correct is lowest
    const { data: attempts, error } = await supabase
      .from("attempts")
      .select("is_correct, questions(chapter_id)")
      .eq("user_id", userId);

    if (error) throw error;
    
    if (!attempts || attempts.length === 0) {
       return NextResponse.json({
          chapter: "intro_basics",
          difficulty: "easy",
          reason: "Not enough data, let's start with fundamentals."
       });
    }

    // A lightweight calculation to find the lowest accuracy chapter
    const stats: Record<string, { total: number; correct: number }> = {};
    attempts.forEach(a => {
        const cId = (a.questions as any)?.chapter_id;
        if (!cId) return;
        if (!stats[cId]) stats[cId] = { total: 0, correct: 0 };
        stats[cId].total += 1;
        if (a.is_correct) stats[cId].correct += 1;
    });

    let weakestChapter = "";
    let lowestAcc = 1.1;

    for (const [cId, data] of Object.entries(stats)) {
        const acc = data.correct / data.total;
        if (acc < lowestAcc) {
            lowestAcc = acc;
            weakestChapter = cId;
        }
    }

    return NextResponse.json({
      chapter: weakestChapter,
      difficulty: "easy",
      reason: `Low accuracy detected (${Math.round(lowestAcc * 100)}%)`
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
