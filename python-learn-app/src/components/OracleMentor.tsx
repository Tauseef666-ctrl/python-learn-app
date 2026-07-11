import { useState } from 'react';
import GlassCard from './GlassCard';

const ASCII_FACE = `
  ╭─────────╮
  │  ·   ·  │
  │    ─    │
  │  ─────  │
  ╰─────────╯
`;

const cannedResponses: Record<string, string[]> = {
  default: [
    "Think about what each part of your code does.",
    "Have you checked the order of operations?",
    "Try tracing through it with a simple example.",
  ],
  'var': [
    "Variables store values. Check if your variable has the right value before using it.",
    "Remember: variables can be reassigned. What value does it hold at this point?",
  ],
  'loop': [
    "Loops repeat a block of code. Count how many times your loop runs.",
    "Watch out for infinite loops! Make sure your condition will eventually be false.",
  ],
  'func': [
    "Functions take inputs and return outputs. What is your function supposed to return?",
    "Did you call the function with the right arguments?",
  ],
  'list': [
    "Lists are zero-indexed in Python. Are you accessing the right index?",
    "Check if your list has the expected items before indexing into it.",
  ],
  'bug': [
    "Bugs are often small typos or off-by-one errors. Compare your code line by line.",
    "What would you expect to happen vs what actually happens?",
  ],
};

interface OracleMentorProps {
  challengeId: string;
  onExplain: (explanation: string) => void;
  disabled?: boolean;
}

export default function OracleMentor({
  challengeId,
  onExplain,
  disabled = false,
}: OracleMentorProps) {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState<string | null>(null);

  const handleAsk = () => {
    if (disabled || !input.trim()) return;

    const prefix = Object.keys(cannedResponses).find((k) =>
      challengeId.toLowerCase().startsWith(k)
    );
    const pool = cannedResponses[prefix || 'default'] || cannedResponses.default;
    const reply = pool[Math.floor(Math.random() * pool.length)];

    setResponse(reply);
    onExplain(input.trim());
    setInput('');
  };

  return (
    <GlassCard className="space-y-4">
      <div className="flex items-center gap-4">
        <pre className="text-[#00ff9c] text-[10px] leading-tight font-mono select-none shrink-0">
          {ASCII_FACE}
        </pre>
        <div>
          <h4 className="text-white font-mono text-sm font-bold">Oracle Mentor</h4>
          <p className="text-white/40 font-mono text-xs">Rubber-duck debugging</p>
        </div>
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={disabled}
          onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
          placeholder="Explain your approach..."
          className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white font-mono text-sm outline-none focus:border-[#00ff9c]/50 transition-colors"
        />
        <button
          onClick={handleAsk}
          disabled={disabled || !input.trim()}
          className="px-4 py-2 rounded-lg bg-[#00ff9c]/20 text-[#00ff9c] font-mono text-sm border border-[#00ff9c]/30 hover:bg-[#00ff9c]/30 transition-colors disabled:opacity-30"
        >
          Ask Oracle
        </button>
      </div>

      {response && (
        <div className="bg-white/5 rounded-lg p-3 border border-white/5">
          <p className="text-xs text-[#39d6ff] font-mono mb-1">🗣️ Oracle says:</p>
          <p className="text-white/70 font-mono text-sm">{response}</p>
        </div>
      )}
    </GlassCard>
  );
}
