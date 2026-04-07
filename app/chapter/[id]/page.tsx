"use client";

import { useParams, useRouter } from "next/navigation";
import { ArrowRight, BookOpen } from "lucide-react";

export default function ChapterPage() {
  const router = useRouter();
  const params = useParams();
  const chapterId = params.id as string;

  const start = () => {
    router.push(`/practice/${chapterId}_kinematics`);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-6 md:p-12 font-sans selection:bg-purple-900">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12 border-b border-neutral-900 pb-8">
           <h2 className="text-4xl font-extrabold capitalize text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 flex items-center gap-4">
             <BookOpen size={36} className="text-blue-500" />
             {chapterId} Intelligence
           </h2>
           <p className="text-neutral-400 mt-4 text-lg">Your diagnostic matrices are ready. Select a subtopic to trigger the algorithmic learning sequence.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {["Motion in 1D", "Relative Motion", "Kinematic Graphs"].map((topic, i) => (
             <div key={i} className="p-6 border border-neutral-800 bg-neutral-900/40 rounded-2xl hover:bg-neutral-800/80 hover:border-neutral-700 transition-all cursor-pointer group shadow-lg"
             onClick={start}>
                <h3 className="font-bold text-xl text-neutral-200 group-hover:text-blue-400 transition-colors">{topic}</h3>
                <p className="text-sm text-neutral-500 mt-3 leading-relaxed border-l-2 border-neutral-800 pl-3">Contains dynamic variable parameters and calculus vectors.</p>
                
                <div className="mt-8 flex justify-between items-center text-xs font-mono font-medium">
                  <span className="text-yellow-500 bg-yellow-500/10 px-3 py-1.5 rounded-md border border-yellow-500/20">Moderate</span>
                  <div className="bg-neutral-950 p-2 rounded-full border border-neutral-800 group-hover:bg-blue-500 group-hover:border-blue-400 transition-colors">
                     <ArrowRight size={16} className="text-neutral-500 group-hover:text-white transition-colors" />
                  </div>
                </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
}
