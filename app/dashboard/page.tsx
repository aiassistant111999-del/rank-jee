"use client";

import { useAgent } from "@/hooks/useAgent";
import AgentPanel from "@/components/AgentPanel";
import { Activity, Target, Zap, LayoutDashboard, Database } from "lucide-react";

function WeakChapters() {
  return (
    <div className="p-6 border border-neutral-800 bg-neutral-900/60 rounded-2xl">
      <h3 className="text-neutral-400 text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2"><Target size={16} /> Vulnerabilities</h3>
      <div className="space-y-3">
         <div className="flex justify-between items-center text-sm">
           <span className="text-rose-400 font-semibold">Laws of Motion</span>
           <span className="text-neutral-500 font-mono">42% acc</span>
         </div>
         <div className="flex justify-between items-center text-sm">
           <span className="text-orange-400 font-semibold">Electrostatics</span>
           <span className="text-neutral-500 font-mono">51% acc</span>
         </div>
         <div className="flex justify-between items-center text-sm">
           <span className="text-yellow-400 font-semibold">Integration</span>
           <span className="text-neutral-500 font-mono">60% acc</span>
         </div>
      </div>
    </div>
  );
}

function AccuracyCard() {
  return (
    <div className="p-6 border border-neutral-800 bg-neutral-900/60 rounded-2xl flex flex-col items-center justify-center text-center relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10"><Activity size={80} /></div>
      <h3 className="text-neutral-400 text-sm font-bold uppercase tracking-wider mb-2 relative z-10">Global Accuracy</h3>
      <span className="text-5xl font-black bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent relative z-10">68.4%</span>
      <p className="text-xs text-neutral-500 mt-2 font-mono relative z-10">+2.1% this week</p>
    </div>
  );
}

function Recommendations() {
  return (
    <div className="p-6 border border-neutral-800 bg-neutral-900/60 rounded-2xl col-span-1 md:col-span-2">
      <h3 className="text-neutral-400 text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2"><Zap size={16} className="text-yellow-500" /> AI Prescribed Next Set</h3>
      <div className="flex items-center justify-between p-4 bg-black/50 rounded-xl border border-neutral-800">
         <div>
            <h4 className="text-lg font-bold text-neutral-200">Laws of Motion · Friction Subtopics</h4>
            <p className="text-sm text-neutral-500 mt-1">Level: Moderate. Directly targeting your lowest recent accuracy metrics.</p>
         </div>
         <button className="bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2 px-6 rounded-lg transition-colors">Engage</button>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { agentState, loading } = useAgent("user_1");

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-6 md:p-10 font-sans">
      <header className="mb-10 flex items-center gap-3 border-b border-neutral-900 pb-6">
         <LayoutDashboard size={32} className="text-blue-500" />
         <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Intelligence Control Center</h1>
            <p className="text-neutral-500 text-sm mt-1 flex items-center gap-2"><Database size={14}/> Connected to Database Vectors</p>
         </div>
      </header>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <WeakChapters />
          <AccuracyCard />
          <Recommendations />
        </div>

        <div className="lg:col-span-1">
          <AgentPanel agentState={agentState} loading={loading} />
        </div>

      </div>
    </div>
  );
}
