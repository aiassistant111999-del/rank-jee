import { callAI } from "@/lib/ai";
import { StudentMemory } from "./memory";

export async function planner(memory: StudentMemory) {
  return callAI(`
You are a highly advanced JEE tutor planning the overarching session trajectory.

Student Persistent Cognitive Model:
- Topic Mastery Matrix: ${JSON.stringify(memory.mastery)}
- Known Weak Zones: ${JSON.stringify(memory.weakZones)}
- Average Question Speed: ${memory.speedAvg.toFixed(2)} seconds

Determine the optimal next micro-session:
1. Identify EXACT target chapter.
2. Identify REQUIRED difficulty tier.
3. Define the specific cognitive goal of the next loop (e.g. "Focus on retaining kinetic friction equations").
`);
}
