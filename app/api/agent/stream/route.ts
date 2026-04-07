export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      const send = (data: any) => {
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify(data)}\n\n`)
        );
      };

      // STEP 1: Planning
      send({ stage: "planning", message: "Intercepting user signal. Analyzing matrix..." });
      await new Promise(r => setTimeout(r, 1000));

      const plan = "Focus on Newton Laws";

      // STEP 2: Question selection
      send({ stage: "plan_ready", message: `Formulating cognitive trajectory. Target: ${plan}` });
      await new Promise(r => setTimeout(r, 1500));

      send({ stage: "selecting", message: "Selecting next question from database via Recommender heuristics..." });
      await new Promise(r => setTimeout(r, 1200));

      // STEP 3: Waiting for answer simulation
      send({ stage: "waiting", message: "Monitoring user response vector..." });

      // STEP 4: Critic analysis (Simulated delay before completion)
      await new Promise(r => setTimeout(r, 1800));
      send({ stage: "analysis", message: "Evaluating reasoning gaps based on selection..." });
      
      // STEP 5: Memory update
      await new Promise(r => setTimeout(r, 1500));
      send({ stage: "memory", message: "Overwriting feedback loop into persistent Postgres Memory." });
      
      await new Promise(r => setTimeout(r, 1000));
      send({ stage: "done", message: "Execution finished. Next iteration ready." });

      controller.close();
    }
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      "Connection": "keep-alive"
    }
  });
}
