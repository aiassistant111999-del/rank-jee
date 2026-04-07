"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Brain, GraduationCap, ArrowRight } from "lucide-react";

export default function HomePage() {
  const router = useRouter();
  const [subject, setSubject] = useState("physics");
  const [cls, setCls] = useState("11");

  const start = () => {
    router.push(`/chapter/${subject}?class=${cls}`);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col items-center justify-center p-6 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-900 via-neutral-950 to-black">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="flex justify-center mb-8 relative">
           <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full" />
           <Brain size={80} className="text-blue-500 relative z-10 animate-pulse" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent pb-2">
          Rank JEE AI
        </h1>
        <p className="text-neutral-400 text-lg leading-relaxed">
          The autonomous multi-agent intelligence system structurally designed to rewire your JEE preparation based on live metrics.
        </p>

        <div className="bg-neutral-900/50 p-6 rounded-2xl border border-neutral-800 shadow-xl flex flex-col gap-5 mt-8 backdrop-blur-sm">
          <div className="flex flex-col text-left gap-2">
             <label className="text-xs uppercase tracking-wider text-neutral-500 font-semibold">Subject Core</label>
             <select 
               className="bg-neutral-950 border border-neutral-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 transition-colors"
               onChange={(e) => setSubject(e.target.value)} value={subject}>
               <option value="physics">Physics</option>
               <option value="chemistry">Chemistry</option>
               <option value="math">Mathematics</option>
             </select>
          </div>

          <div className="flex flex-col text-left gap-2">
             <label className="text-xs uppercase tracking-wider text-neutral-500 font-semibold">Academic Tier</label>
             <select 
               className="bg-neutral-950 border border-neutral-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 transition-colors"
               onChange={(e) => setCls(e.target.value)} value={cls}>
               <option value="11">Class 11 Fundamentals</option>
               <option value="12">Class 12 Advanced</option>
             </select>
          </div>

          <button onClick={start} className="mt-4 w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 shadow-[0_0_20px_rgba(37,99,235,0.4)]">
            <GraduationCap size={20} />
            Initialize Neural Pathway
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
