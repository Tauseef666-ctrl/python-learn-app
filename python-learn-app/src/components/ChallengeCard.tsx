import { useState } from 'react';
import GlassCard from './GlassCard';
import CodeEditor from './CodeEditor';

interface Challenge {
  prompt: string;
  starterCode: string;
  expectedOutput: string;
  hints: string[];
  difficulty: 'easy' | 'medium' | 'hard';
}

interface ChallengeCardProps {
  challenge: Challenge;
  index: number;
  onRun: (code: string) => void;
  onComplete: () => void;
  onSolution?: (code: string) => void;
}

const diffColors = { easy: '#00ff9c', medium: '#ffd700', hard: '#ff4444' };

export default function ChallengeCard({
  challenge,
  index,
  onRun,
  onComplete,
  onSolution,
}: ChallengeCardProps) {
  const [code, setCode] = useState(challenge.starterCode);
  const [hintIndex, setHintIndex] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [output, setOutput] = useState<string | null>(null);

  const handleRun = () => {
    setAttempts((a) => a + 1);
    onRun(code);
  };

  const handleReset = () => {
    setCode(challenge.starterCode);
    setOutput(null);
  };

  const handleShowSolution = () => {
    if (attempts >= 2 && onSolution) {
      setShowSolution(true);
      onSolution(code);
    }
  };

  return (
    <GlassCard className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-xs text-white/40 font-mono">Challenge #{index + 1}</span>
        <span
          className="text-xs font-mono px-2 py-0.5 rounded-full border"
          style={{
            color: diffColors[challenge.difficulty],
            borderColor: diffColors[challenge.difficulty],
          }}
        >
          {challenge.difficulty}
        </span>
      </div>

      <p className="text-white/90 font-mono text-sm leading-relaxed">{challenge.prompt}</p>

      <CodeEditor code={code} onChange={setCode} minHeight="150px" />

      <div className="flex flex-wrap gap-2">
        <button
          onClick={handleRun}
          className="px-4 py-2 rounded-lg bg-[#00ff9c]/20 text-[#00ff9c] font-mono text-sm border border-[#00ff9c]/30 hover:bg-[#00ff9c]/30 transition-colors"
        >
          ▶ Run
        </button>
        <button
          onClick={handleReset}
          className="px-4 py-2 rounded-lg bg-white/5 text-white/60 font-mono text-sm border border-white/10 hover:bg-white/10 transition-colors"
        >
          Reset
        </button>
        {challenge.hints.length > 0 && hintIndex < challenge.hints.length && (
          <button
            onClick={() => setHintIndex((i) => Math.min(i + 1, challenge.hints.length))}
            className="px-4 py-2 rounded-lg bg-[#39d6ff]/10 text-[#39d6ff] font-mono text-sm border border-[#39d6ff]/30 hover:bg-[#39d6ff]/20 transition-colors"
          >
            Hint ({hintIndex}/{challenge.hints.length})
          </button>
        )}
        {attempts >= 2 && !showSolution && onSolution && (
          <button
            onClick={handleShowSolution}
            className="px-4 py-2 rounded-lg bg-[#ffd700]/10 text-[#ffd700] font-mono text-sm border border-[#ffd700]/30 hover:bg-[#ffd700]/20 transition-colors"
          >
            Show Solution
          </button>
        )}
      </div>

      {hintIndex > 0 && (
        <div className="space-y-1">
          {challenge.hints.slice(0, hintIndex).map((h, i) => (
            <p key={i} className="text-[#39d6ff]/80 text-xs font-mono">
              💡 Hint {i + 1}: {h}
            </p>
          ))}
        </div>
      )}

      {output !== null && (
        <pre className="bg-black/40 rounded-lg p-3 text-sm font-mono text-white/70 overflow-x-auto">
          {output}
        </pre>
      )}
    </GlassCard>
  );
}
