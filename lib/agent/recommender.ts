import { callAI } from "@/lib/ai";

export async function recommender(userId: string) {
  return callAI(`
Based on student performance analysis:

Suggest:
- exact next chapter
- difficulty tier
- question type

Keep it optimal for JEE Main and Advanced preparation.
`);
}
