import { planner } from "./planner";
import { recommender } from "./recommender";
import { critic } from "./critic";
import { getMemory, saveMemory, updateMemory } from "./memory";
import { supabase } from "@/lib/db";

export async function runAgent(userId: string) {
  // 1. Load memory layer (The Real Intelligence Core)
  const memory = await getMemory(userId);

  // 2. Plan path based on persistent memory graph
  const plan = await planner(memory);

  // 3. Select actual targeted questions securely based on memory gaps
  const next = await recommender(memory);

  // 4. Retrieve exactly the last 5 immediate attempts
  const { data: attempts } = await supabase
    .from("attempts")
    .select("*, questions(chapter_id)")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(5);

  const latestAttempts = attempts || [];

  // 5. Critic evaluates exact immediate localized errors
  const feedback = await critic(latestAttempts);

  // 6. Push local attempts against long-term memory matrix to update weights
  const updatedMemory = updateMemory(memory, latestAttempts);
  await saveMemory(updatedMemory);

  return {
    plan,
    next,
    feedback,
    steps: [
      "Accessing persistent Student Memory graph...",
      "Planning trajectory based on mastery weights...",
      "Executing Recommender heuristics...",
      "Critic analyzing latest error payloads...",
      "Continuously updating Memory Matrix..."
    ]
  };
}
