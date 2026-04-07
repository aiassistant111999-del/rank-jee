import { Sparkles, CheckCircle2, XCircle } from "lucide-react";

export function AnswerPanel({ correct }: { correct: boolean | null }) {
  if (correct === null) return null;

  return (
    <div className={`mt-8 p-5 rounded-2xl flex flex-col md:flex-row items-center justify-between border shadow-lg ${correct ? 'bg-emerald-950/20 border-emerald-900/50' : 'bg-rose-950/20 border-rose-900/50'}`}>
      <div className="flex items-center gap-3">
        {correct ? <CheckCircle2 className="text-emerald-500" size={24}/> : <XCircle className="text-rose-500" size={24} />}
        <span className={`font-bold text-lg ${correct ? 'text-emerald-400' : 'text-rose-400'}`}>
          {correct ? "Target Acquired (Correct)" : "Vector Misaligned (Incorrect)"}
        </span>
      </div>
      
      <button className="flex items-center gap-2 text-sm text-purple-300 hover:text-white font-bold transition-all bg-purple-900/40 hover:bg-purple-600 px-4 py-2.5 rounded-xl border border-purple-800/60 mt-4 md:mt-0 shadow-[0_0_15px_rgba(168,85,247,0.2)]">
        <Sparkles size={18} /> Trigger AI Explanation
      </button>
    </div>
  );
}
