"use client";

import { BrainCircuit, Loader2 } from "lucide-react";

export default function AgentLivePanel({ events, isActive }: { events: any[], isActive: boolean }) {
  return (
    <div className="flex flex-col p-6 rounded-2xl bg-black/90 border border-neutral-800 text-white shadow-[0_0_40px_rgba(0,0,0,0.5)] overflow-hidden relative min-h-[400px]">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-rose-500 opacity-60" />
      
      <div className="flex items-center gap-3 mb-6">
        <BrainCircuit className={isActive ? "text-purple-400 animate-pulse" : "text-blue-500"} size={28} />
        <h2 className="text-xl font-bold tracking-tight">AI Agent Live Stream</h2>
      </div>

      <div className="space-y-5 font-mono text-sm overflow-y-auto max-h-[400px] scrollbar-thin scrollbar-thumb-neutral-800">
        {events.map((e, i) => (
          <div key={i} className="animate-in fade-in slide-in-from-bottom-2 duration-300 flex flex-col gap-1">
            <span className="text-neutral-500 text-xs uppercase tracking-wider">[{e.stage}]</span>
            <p className="text-green-400 flex items-start gap-2">
              <span className="text-green-600 font-black">&gt;</span>
              {e.message}
            </p>
          </div>
        ))}

        {isActive && (
          <div className="flex items-center gap-3 text-yellow-500 font-medium pt-4 border-t border-dashed border-neutral-800">
             <Loader2 className="animate-spin" size={16} />
             <span className="animate-pulse">Awaiting sub-routine execution...</span>
          </div>
        )}
      </div>

      {!isActive && events.length === 0 && (
         <div className="flex-1 flex flex-col items-center justify-center text-neutral-600 mt-10 p-8 border border-neutral-800/40 border-dashed rounded-xl text-center text-sm bg-neutral-900/30 backdrop-blur-sm">
           <BrainCircuit className="opacity-30 mb-3" size={32} />
           <p className="font-semibold text-neutral-400">Stream Connection Idle</p>
           <p className="mt-1">Engage the practice system to watch the AI think live.</p>
         </div>
      )}
    </div>
  );
}
