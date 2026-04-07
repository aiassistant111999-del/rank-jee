import { callAI } from "@/lib/ai";
import { supabase } from "@/lib/db";

export async function critic(userId: string) {
  const { data: attempts } = await supabase
    .from("attempts")
    .select("*, questions(chapter_id, difficulty)")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(20);

  return callAI(`
Analyze this student's recent practice attempts contextually:

${JSON.stringify(attempts, null, 2)}

Tell:
- weak concepts
- repeated errors
- highly strategic improvement advice
`);
}
