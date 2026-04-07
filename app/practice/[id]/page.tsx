"use client";

import { useState } from "react";
import { QuestionCard } from "@/components/QuestionCard";
import { AnswerPanel } from "@/components/AnswerPanel";
import { ProgressBar } from "@/components/ProgressBar";
import AgentLivePanel from "@/components/AgentLivePanel";
import { useAgentStream } from "@/hooks/useAgentStream";
import { ArrowRight, Target } from "lucide-react";

export default function PracticeScreen() {
  const [selected, setSelected] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [correct, setCorrect] = useState<boolean | null>(null);
  
  // Real-time SSE ChatGPT style hook
  const { events, isActive, startStream } = useAgentStream();

  const handleSubmit = () => {
    setSubmitted(true);
    const isCorrect = selected === "B"; 
    setCorrect(isCorrect);
    
    // Automatically trigger the intelligent real-time SSE stream!
    startStream();
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col xl:flex-row font-sans selection:bg-purple-900">
      <div className="w-full xl:w-2/3 p-6 md:p-10 flex flex-col border-r border-neutral-900 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-neutral-950 via-neutral-950 to-black">
        <header className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
           <div>
             <h2 className="text-2xl font-bold flex items-center gap-2 tracking-tight"><Target className="text-blue-500" /> Live Neural Practice</h2>
             <p className="text-neutral-500 text-sm mt-1">Algorithm streams data natively upon interaction.</p>
           </div>
           <div className="w-full md:w-64">
             <div className="flex justify-between text-xs text-neutral-400 font-mono font-semibold mb-2 tracking-wide">
               <span>SESSION PROGRESS</span>
               <span className="text-blue-400">35%</span>
             </div>
             <ProgressBar value={35} />
           </div>
        </header>

        <QuestionCard question="A rigid body starts from rest and accelerates uniformly at 4 m/s². What is its velocity after traversing 50 meters?" />

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          {["A", "B", "C", "D"].map((opt) => (
            <button
              key={opt}
              onClick={() => !submitted && !isActive && setSelected(opt)}
              disabled={submitted || isActive}
              className={`p-5 rounded-2xl flex items-center justify-between text-left transition-all font-bold border-2
                ${selected === opt ? 'border-blue-500 bg-blue-900/40 text-blue-200' : 'border-neutral-800 bg-neutral-900/60 hover:border-neutral-600 text-neutral-300'}
                ${submitted && opt === "B" ? 'border-emerald-500 bg-emerald-900/40 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.3)]' : ''}
              `}
            >
              <span className="flex items-center gap-3">
                 <span className={`flex items-center justify-center w-8 h-8 rounded-lg text-sm transition-colors ${selected === opt ? 'bg-blue-600 text-white' : 'bg-neutral-800 text-neutral-400'}`}>{opt}</span>
              </span>
              {opt === "A" && <span className="opacity-80 font-mono">10 m/s</span>}
              {opt === "B" && <span className="opacity-80 font-mono">20 m/s</span>}
              {opt === "C" && <span className="opacity-80 font-mono">40 m/s</span>}
              {opt === "D" && <span className="opacity-80 font-mono">80 m/s</span>}
            </button>
          ))}
        </div>

        {!submitted && selected && (
           <button onClick={handleSubmit} className="mt-10 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-5 rounded-2xl transition-all shadow-[0_0_30px_rgba(79,70,229,0.4)] active:scale-[0.98] flex justify-center items-center gap-2 text-lg">
             Lock Target Vector <ArrowRight size={20} />
           </button>
        )}

        {submitted && (
           <AnswerPanel correct={correct} />
        )}
      </div>

      <div className="w-full xl:w-1/3 bg-black flex flex-col p-6 border-t xl:border-l xl:border-t-0 border-neutral-900 pt-10 xl:pt-6">
        <AgentLivePanel events={events} isActive={isActive} />
      </div>
    </div>
  );
}
