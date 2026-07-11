import GlassCard from './GlassCard';
import CodeEditor from './CodeEditor';

interface FunTask {
  title: string;
  description: string;
  instructions: string[];
  starterCode: string;
  expectedBehavior: string;
  hint: string;
}

interface FunTaskCardProps {
  funTask: FunTask;
  onStart?: () => void;
}

export default function FunTaskCard({ funTask, onStart }: FunTaskCardProps) {
  return (
    <GlassCard className="space-y-4">
      <h3 className="text-[#00ff9c] font-mono text-lg font-bold">{funTask.title}</h3>
      <p className="text-white/80 font-mono text-sm">{funTask.description}</p>

      <div className="space-y-2">
        {funTask.instructions.map((inst, i) => (
          <div
            key={i}
            className="flex items-start gap-3 text-sm font-mono text-white/70"
          >
            <span className="w-6 h-6 rounded-full bg-[#00ff9c]/20 text-[#00ff9c] flex items-center justify-center shrink-0 text-xs font-bold">
              {i + 1}
            </span>
            <span className="pt-1">{inst}</span>
          </div>
        ))}
      </div>

      <CodeEditor code={funTask.starterCode} readOnly minHeight="100px" />

      <div className="bg-white/5 rounded-lg p-3 border border-white/5">
        <p className="text-xs text-white/40 font-mono mb-1">Expected behavior:</p>
        <p className="text-white/70 font-mono text-sm">{funTask.expectedBehavior}</p>
      </div>

      <div className="bg-[#39d6ff]/5 rounded-lg p-3 border border-[#39d6ff]/10">
        <p className="text-xs text-[#39d6ff]/60 font-mono mb-1">💡 Hint</p>
        <p className="text-[#39d6ff]/80 font-mono text-sm">{funTask.hint}</p>
      </div>

      <button
        onClick={onStart}
        className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-[#00ff9c]/30 to-[#39d6ff]/30 text-white font-mono text-sm border border-white/10 hover:from-[#00ff9c]/40 hover:to-[#39d6ff]/40 transition-all"
      >
        🚀 Start Fun Task
      </button>
    </GlassCard>
  );
}
