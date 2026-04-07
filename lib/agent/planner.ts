import { callAI } from "@/lib/ai";

export async function planner(userId: string) {
  return callAI(`
Student is preparing for JEE.

Decide:
- which chapter to study next
- which difficulty level

Based on weak topics and past performance. You are the architect of their path.
`);
}
