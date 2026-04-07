import { supabase } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { chapterId, difficulty, limit = 10 } = await req.json();

    let query = supabase.from("questions").select("*");
    
    if (chapterId) query = query.eq("chapter_id", chapterId);
    if (difficulty) query = query.eq("difficulty", difficulty);
    
    const { data, error } = await query.limit(limit);
    if (error) throw error;

    return NextResponse.json({ questions: data });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
