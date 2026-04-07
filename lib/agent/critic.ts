import { callAI } from "@/lib/ai";

export async function critic(attempts: any[]) {
  if (!attempts || attempts.length === 0) {
    return "Insufficient data stream to form a targeted contextual critique.";
  }

  return callAI(`
As a cognitive pattern analyzer, evaluate these exact immediate student attempts:

${JSON.stringify(attempts.map(a => ({
   topic: a.questions?.chapter_id || 'unknown',
   correct: a.is_correct,
   time: a.time_taken_seconds
})), null, 2)}

Provide a strict, high-value analysis:
- Root cause of repeated errors
- Underlying reasoning gaps
- Clear actionable correction protocol
`);
}
