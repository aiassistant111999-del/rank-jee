"use client";

import { useState } from "react";

export function useAgent(userId: string) {
  const [agentState, setAgentState] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const runAgent = async () => {
    setLoading(true);
    setAgentState(null);

    const res = await fetch("/api/agent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId }),
    });

    const data = await res.json();
    setAgentState(data);
    setLoading(false);
  };

  return { agentState, loading, runAgent };
}
