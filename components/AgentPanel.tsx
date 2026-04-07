"use client";

import { useEffect, useState } from "react";
import { BrainCircuit, Loader2, Target, Lightbulb, AlertTriangle } from "lucide-react";

export default function AgentPanel({ agentState, loading }: { agentState: any, loading: boolean }) {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    if (loading) {
      setStepIndex(0);
      const interval = setInterval(() => {
        setStepIndex(prev => prev + 1);
      }, 1200);
      return () => clearInterval(interval);
    }
  }, [loading]);

  const simulatedSteps = [
    "Analyzing historical accuracy layers...",
    "Querying cross-topic dependencies...",
    "Selecting high-value target chapter...",
    "Formulating optimal difficulty vector..."
  ];

  return (
    <div className="flex flex-col p-6 rounded-2xl bg-black/90 border border-neutral-800 text-white shadow-[0_0_40px_rgba(0,0,0,0.5)] overflow-hidden relative min-h-[400px]">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-rose-500 opacity-60" />
      
      <div className="flex items-center gap-3 mb-6">
        <BrainCircuit className={loading ? "text-purple-400 animate-pulse" : "text-blue-500"} size={28} />
        <h2 className="text-xl font-bold tracking-tight">AI Brain Pipeline</h2>
      </div>

      {loading && (
        <div className="flex flex-col gap-3 mt-2">
          <div className="flex items-center gap-3 text-yellow-500 font-medium">
             <Loader2 className="animate-spin" size={20} />
             <span>Thinking...</span>
          </div>
          <div className="space-y-3 text-sm text-neutral-400 font-mono mt-4 border-l-2 border-yellow-500/30 pl-4">
             {simulatedSteps.slice(0, stepIndex + 1).map((s, i) => (
                <p key={i} className="text-green-400 opacity-90 transition-opacity duration-300">
                  <span className="text-neutral-500 mr-2">[{i + 1}/4]</span> {s}
                </p>
             ))}
          </div>
        </div>
      )}

      {agentState && !loading && (
        <div className="flex flex-col gap-5 mt-2 animate-in fade-in duration-700">
          
          <div className="bg-neutral-900/60 p-4 rounded-xl border border-neutral-800 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-blue-400 mb-2">
               <Target size={18} />
               <h3 className="font-semibold">Execution Plan</h3>
            </div>
            <p className="text-sm leading-relaxed text-neutral-300">{agentState.plan}</p>
          </div>

          <div className="bg-neutral-900/60 p-4 rounded-xl border border-neutral-800 backdrop-blur-sm">
             <div className="flex items-center gap-2 text-purple-400 mb-2">
               <Lightbulb size={18} />
               <h3 className="font-semibold">Next Tactical Step</h3>
            </div>
            <p className="text-sm leading-relaxed text-neutral-300">{agentState.next}</p>
          </div>

          <div className="bg-neutral-900/60 p-4 rounded-xl border border-neutral-800 backdrop-blur-sm">
             <div className="flex items-center gap-2 text-rose-400 mb-2">
               <AlertTriangle size={18} />
               <h3 className="font-semibold">Critic Analysis</h3>
            </div>
            <p className="text-sm leading-relaxed text-neutral-300">{agentState.feedback}</p>
          </div>

          {agentState.steps && (
            <div className="mt-2 pt-4 border-t border-neutral-800 border-dashed">
               <h4 className="text-xs uppercase tracking-wider text-neutral-500 mb-3">Live Mental Trace</h4>
               <div className="space-y-1.5">
                 {agentState.steps.map((s: string, i: number) => (
                    <p key={i} className="text-xs font-mono text-green-500/70">
                      <span className="text-neutral-600 mr-1">&gt;</span> {s}
                    </p>
                 ))}
               </div>
            </div>
          )}

        </div>
      )}

      {!agentState && !loading && (
         <div className="flex-1 flex flex-col items-center justify-center text-neutral-600 mt-10 p-8 border border-neutral-800/40 border-dashed rounded-xl text-center text-sm">
           <BrainCircuit className="opacity-20 mb-3" size={32} />
           <p>The neural pathway is idle.</p>
           <p className="mt-1">Awaiting user interaction to trigger learning sequence.</p>
         </div>
      )}
    </div>
  );
}
