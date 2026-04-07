import { planner } from "./planner";
import { recommender } from "./recommender";
import { critic } from "./critic";

export async function runAgent(userId: string) {
  // Step 1: Plan next action
  const plan = await planner(userId);

  // Step 2: Recommend next question set
  const next = await recommender(userId);

  // Step 3: Analyze performance
  const feedback = await critic(userId);

  return {
    plan,
    next,
    feedback,
    steps: [
      "Analyzing weak areas securely from Postgres...",
      "Cross-referencing historical accuracy layers...",
      "Selecting high-value target chapter...",
      "Choosing difficulty threshold based on cognitive load...",
      "Formulating optimal practice scenario..."
    ]
  };
}
