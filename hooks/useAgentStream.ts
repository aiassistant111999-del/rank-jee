"use client";

import { useEffect, useState } from "react";

export function useAgentStream() {
  const [events, setEvents] = useState<any[]>([]);
  const [isActive, setIsActive] = useState(false);

  const startStream = () => {
    setIsActive(true);
    setEvents([]);
  };

  useEffect(() => {
    if (!isActive) return;

    const eventSource = new EventSource("/api/agent/stream");

    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setEvents((prev) => [...prev, data]);
      
      if (data.stage === "done") {
        eventSource.close();
        setIsActive(false);
      }
    };

    eventSource.onerror = () => {
      eventSource.close();
      setIsActive(false);
    };

    return () => eventSource.close();
  }, [isActive]);

  return { events, startStream, isActive };
}
