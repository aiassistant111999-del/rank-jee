import { supabase } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    if (!userId) {
       return NextResponse.json({ error: "Missing userId" }, { status: 400 });
    }

    const { data: attempts, error } = await supabase
      .from("attempts")
      .select("*")
      .eq("user_id", userId);

    if (error) throw error;

    const total = attempts.length;
    const correct = attempts.filter((d: any) => d.is_correct).length;
    const accuracy = total > 0 ? (correct / total) * 100 : 0;

    return NextResponse.json({
      accuracy,
      total
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
