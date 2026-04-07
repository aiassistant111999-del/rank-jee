export function QuestionCard({ question }: { question: string }) {
  return (
    <div className="border border-neutral-800 bg-neutral-900/60 p-8 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-indigo-600" />
      <h3 className="text-xs uppercase tracking-widest text-neutral-500 mb-5 font-mono font-bold">Live Target Vector</h3>
      <p className="text-xl md:text-2xl text-neutral-200 font-medium leading-relaxed tracking-wide">{question}</p>
    </div>
  );
}
