import { supabase } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { userId, questionId, selected, time } = await req.json();

    // Fetch the correct answer from DB
    const { data: q, error: qError } = await supabase
      .from("questions")
      .select("options, correct_option_index")
      .eq("id", questionId)
      .single();

    if (qError) throw qError;

    // Check correctness based on our previous SQL schema architecture
    const correctAnswerValue = q.options[q.correct_option_index];
    const isCorrect = correctAnswerValue === selected;
    
    // Attempt tracking
    const { error: insertError } = await supabase.from("attempts").insert({
      user_id: userId,
      question_id: questionId,
      selected_option_index: q.options.indexOf(selected),
      is_correct: isCorrect,
      time_taken_seconds: time
    });

    if (insertError) throw insertError;

    return NextResponse.json({
      correct: isCorrect,
      correctAnswer: correctAnswerValue
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
