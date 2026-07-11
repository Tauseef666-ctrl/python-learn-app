import { useState } from 'react';
import GlassCard from './GlassCard';
import CodeEditor from './CodeEditor';

type QuestionType = 'mcq' | 'fill-blank' | 'code-output' | 'spot-bug';

interface Question {
  type: QuestionType;
  question: string;
  code?: string;
  options?: string[];
  answer: string;
  explanation: string;
  buggyLines?: number[];
  correctLine?: number;
}

interface QuizQuestionProps {
  question: Question;
  onAnswer: (correct: boolean) => void;
  disabled?: boolean;
}

export default function QuizQuestion({
  question,
  onAnswer,
  disabled = false,
}: QuizQuestionProps) {
  const [answered, setAnswered] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [textInput, setTextInput] = useState('');
  const [bugLine, setBugLine] = useState<number | null>(null);

  const isCorrect = () => {
    if (!answered) return false;
    if (question.type === 'mcq') return selected === question.answer;
    if (question.type === 'fill-blank')
      return textInput.trim().toLowerCase() === question.answer.trim().toLowerCase();
    if (question.type === 'code-output')
      return textInput.trim() === question.answer.trim();
    if (question.type === 'spot-bug') return bugLine === question.correctLine;
    return false;
  };

  const handleAnswer = (val?: string) => {
    if (disabled || answered) return;
    if (val !== undefined) setSelected(val);
    const correct =
      question.type === 'mcq'
        ? val === question.answer
        : question.type === 'spot-bug'
          ? bugLine === question.correctLine
          : textInput.trim().toLowerCase() === question.answer.trim().toLowerCase();
    if (question.type !== 'spot-bug' && question.type !== 'mcq') {
      setAnswered(true);
      onAnswer(correct);
    }
  };

  const handleConfirmText = () => {
    if (disabled || answered) return;
    setAnswered(true);
    const correct = textInput.trim().toLowerCase() === question.answer.trim().toLowerCase();
    onAnswer(correct);
  };

  const handleSpotBug = (line: number) => {
    if (disabled || answered) return;
    setBugLine(line);
    setAnswered(true);
    onAnswer(line === question.correctLine);
  };

  return (
    <GlassCard className="space-y-4">
      <p className="text-white/90 font-mono text-sm">{question.question}</p>

      {question.code && question.type !== 'spot-bug' && (
        <CodeEditor code={question.code} readOnly minHeight="120px" />
      )}

      {question.type === 'spot-bug' && question.code && (
        <pre className="bg-black/40 rounded-lg p-3 text-sm font-mono text-white/80 overflow-x-auto">
          {question.code.split('\n').map((line, i) => (
            <div key={i} className="flex items-start gap-2">
              <span className="text-white/30 w-8 shrink-0 text-right select-none">
                {i + 1}
              </span>
              <span className="flex-1">{line}</span>
            </div>
          ))}
        </pre>
      )}

      {question.type === 'spot-bug' && question.code && (
        <div className="space-y-1">
          {question.code.split('\n').map((_, i) => (
            <label
              key={i}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg cursor-pointer text-sm font-mono transition-colors ${
                answered
                  ? i === question.correctLine
                    ? 'bg-[#00ff9c]/20 text-[#00ff9c]'
                    : bugLine === i
                      ? 'bg-red-500/20 text-red-400'
                      : 'text-white/40'
                  : 'text-white/60 hover:bg-white/5'
              }`}
            >
              <input
                type="radio"
                name="bug-line"
                value={i}
                checked={bugLine === i}
                onChange={() => handleSpotBug(i)}
                disabled={disabled || answered}
                className="accent-[#00ff9c]"
              />
              Line {i + 1}
            </label>
          ))}
        </div>
      )}

      {question.type === 'mcq' && question.options && (
        <div className="space-y-2">
          {question.options.map((opt) => {
            let bg = 'bg-white/5 hover:bg-white/10';
            if (answered) {
              if (opt === question.answer) bg = 'bg-[#00ff9c]/20 border-[#00ff9c]';
              else if (opt === selected) bg = 'bg-red-500/20 border-red-500';
            }
            return (
              <button
                key={opt}
                disabled={disabled || answered}
                onClick={() => handleAnswer(opt)}
                className={`w-full text-left px-4 py-2.5 rounded-xl border border-white/10 text-sm font-mono transition-all ${bg} ${
                  answered ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      )}

      {(question.type === 'fill-blank' || question.type === 'code-output') && (
        <div className="flex gap-2">
          <input
            type="text"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            disabled={disabled || answered}
            onKeyDown={(e) => e.key === 'Enter' && handleConfirmText()}
            placeholder={
              question.type === 'code-output' ? 'Type expected output...' : 'Type your answer...'
            }
            className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white font-mono text-sm outline-none focus:border-[#00ff9c]/50 transition-colors"
          />
          <button
            onClick={handleConfirmText}
            disabled={disabled || answered || !textInput.trim()}
            className="px-4 py-2 rounded-lg bg-[#00ff9c]/20 text-[#00ff9c] font-mono text-sm border border-[#00ff9c]/30 hover:bg-[#00ff9c]/30 transition-colors disabled:opacity-30"
          >
            Check
          </button>
        </div>
      )}

      {answered && (
        <div
          className={`p-3 rounded-xl text-sm font-mono ${
            isCorrect()
              ? 'bg-[#00ff9c]/10 text-[#00ff9c] border border-[#00ff9c]/30'
              : 'bg-red-500/10 text-red-400 border border-red-500/30'
          }`}
        >
          <p className="font-bold mb-1">{isCorrect() ? 'Correct!' : 'Not quite.'}</p>
          <p className="text-white/60">{question.explanation}</p>
        </div>
      )}
    </GlassCard>
  );
}
