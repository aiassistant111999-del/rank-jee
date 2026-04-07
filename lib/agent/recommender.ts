import { supabase } from "@/lib/db";
import { StudentMemory } from "./memory";

export async function recommender(memory: StudentMemory) {
  // AI Rules + Database Hybrid Logic
  const weakTopic = memory.weakZones.length > 0 ? memory.weakZones[0] : null;

  let query = supabase.from("questions").select("*");
  if (weakTopic) query = query.eq("chapter_id", weakTopic);
  
  // Push easy difficulty if it's a weak zone
  const difficulty = weakTopic ? 'easy' : 'medium';
  query = query.eq("difficulty", difficulty).limit(3);

  const { data: questions } = await query;
  
  if (questions && questions.length > 0) {
    return `Query targeted ${questions.length} questions inside ${weakTopic || 'general patterns'} at [${difficulty}] vector.`;
  }

  return `System locked onto forcing mechanics practice at foundational levels to build speed.`;
}
