import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '../store/appStore';
import { CHAPTERS } from '../data/chapters';
import { whitehatChallenges } from '../data/whitehatChallenges';
import MatrixBg from '../components/MatrixBg';
import GlassCard from '../components/GlassCard';
import ChallengeCard from '../components/ChallengeCard';
import { runPythonCode } from '../utils/pyodide';

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -24 },
};

type PracticeTab = 'random' | 'timed' | 'daily' | 'whitehat';

function seededRandom(seed: string): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (Math.imul(31, h) + seed.charCodeAt(i)) | 0;
  }
  return (Math.abs(h) % 1000) / 1000;
}

const diffLevels: ('easy' | 'medium' | 'hard')[] = ['easy', 'medium', 'hard'];

export function Practice() {
  const { progress, recordChallengeResult } = useAppStore();
  const [tab, setTab] = useState<PracticeTab>('random');
  const [correct, setCorrect] = useState(0);
  const [total, setTotal] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [timeLeft, setTimeLeft] = useState(300);
  const [timedActive, setTimedActive] = useState(false);
  const [currentChallenge, setCurrentChallenge] = useState<any>(null);
  const [challengeIndex, setChallengeIndex] = useState(0);

  const allChallenges = CHAPTERS.flatMap((ch) =>
    ch.challenges.map((c) => ({ ...c, chapterId: ch.id }))
  );

  const getAdaptiveDifficulty = useCallback((): 'easy' | 'medium' | 'hard' => {
    const last = progress.lastResults || [];
    if (last.length < 3) return 'easy';
    const avg = last.slice(-3).reduce((a, b) => a + b, 0) / 3;
    return avg >= 0.66 ? 'hard' : avg >= 0.33 ? 'medium' : 'easy';
  }, [progress.lastResults]);

  const pickChallenge = useCallback(
    (t: PracticeTab) => {
      if (t === 'whitehat') {
        const wh = whitehatChallenges.map((w) => ({
          prompt: w.description,
          starterCode: w.initialCode,
          expectedOutput: '',
          hints: [w.hint],
          difficulty: w.difficulty as 'easy' | 'medium' | 'hard',
        }));
        const idx = Math.floor(Math.random() * wh.length);
        setCurrentChallenge(wh[idx]);
        setChallengeIndex(idx);
        return;
      }

      const diff = getAdaptiveDifficulty();
      let pool = allChallenges;

      if (t === 'daily') {
        const today = new Date().toISOString().split('T')[0];
        const seed = seededRandom(today);
        const idx = Math.floor(seed * allChallenges.length);
        setCurrentChallenge(allChallenges[idx]);
        setChallengeIndex(idx);
        return;
      }

      if (t === 'random') {
        pool = pool.filter((c) => c.difficulty === diff);
        if (pool.length === 0) pool = allChallenges;
      }

      const idx = Math.floor(Math.random() * pool.length);
      setCurrentChallenge(pool[idx]);
      setChallengeIndex(idx);
    },
    [allChallenges, getAdaptiveDifficulty]
  );

  useEffect(() => {
    pickChallenge(tab);
  }, [tab]);

  useEffect(() => {
    if (!timedActive || tab !== 'timed') return;
    if (timeLeft <= 0) {
      setTimedActive(false);
      return;
    }
    const t = setInterval(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [timedActive, timeLeft, tab]);

  const handleRun = async (code: string) => {
    const { output, error } = await runPythonCode(code);
    return output || error || '';
  };

  const handleComplete = () => {
    setCorrect((c) => c + 1);
    setTotal((t) => t + 1);
    setXpEarned((x) => x + 50);
    recordChallengeResult(1);
    pickChallenge(tab);
  };

  const handleNext = () => {
    setTotal((t) => t + 1);
    recordChallengeResult(0);
    pickChallenge(tab);
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

  const tabs: { key: PracticeTab; label: string }[] = [
    { key: 'random', label: 'Random' },
    { key: 'timed', label: 'Timed' },
    { key: 'daily', label: 'Daily' },
    { key: 'whitehat', label: 'White-Hat' },
  ];

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.3 }}
      style={{
        minHeight: '100vh',
        backgroundColor: '#0a0e14',
        padding: '24px 16px 100px',
        position: 'relative',
        fontFamily: "'Fira Code', monospace",
      }}
    >
      <MatrixBg opacity={0.03} />

      <h1
        style={{
          fontSize: 24,
          fontWeight: 700,
          color: '#00ff9c',
          textShadow: '0 0 20px #00ff9c66',
          marginBottom: 16,
        }}
      >
        ⚔️ Practice Arena
      </h1>

      <GlassCard style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
          <div>
            <p style={{ fontSize: 11, color: '#ffffff66' }}>Correct</p>
            <p style={{ fontSize: 22, fontWeight: 700, color: '#00ff9c' }}>{correct}</p>
          </div>
          <div>
            <p style={{ fontSize: 11, color: '#ffffff66' }}>Total</p>
            <p style={{ fontSize: 22, fontWeight: 700, color: '#ffffff' }}>{total}</p>
          </div>
          <div>
            <p style={{ fontSize: 11, color: '#ffffff66' }}>XP Earned</p>
            <p style={{ fontSize: 22, fontWeight: 700, color: '#ffd700' }}>{xpEarned}</p>
          </div>
        </div>
      </GlassCard>

      <div style={{ display: 'flex', gap: 6, marginBottom: 20, overflowX: 'auto', paddingBottom: 4 }}>
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => {
              setTab(t.key);
              if (t.key === 'timed') setTimedActive(true);
            }}
            style={{
              padding: '8px 14px',
              borderRadius: 10,
              border: '1px solid',
              borderColor: tab === t.key ? '#00ff9c66' : '#ffffff15',
              backgroundColor: tab === t.key ? '#00ff9c18' : 'transparent',
              color: tab === t.key ? '#00ff9c' : '#ffffff66',
              fontFamily: "'Fira Code', monospace",
              fontSize: 12,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'timed' && (
        <GlassCard
          glowColor={timeLeft < 60 ? '#ff4444' : '#39d6ff'}
          style={{ marginBottom: 16, textAlign: 'center' }}
        >
          <p style={{ fontSize: 28, fontWeight: 700, color: timeLeft < 60 ? '#ff4444' : '#39d6ff' }}>
            {formatTime(timeLeft)}
          </p>
          {timeLeft <= 0 && (
            <p style={{ color: '#ff4444', fontSize: 14, marginTop: 8 }}>⏰ Time's up!</p>
          )}
        </GlassCard>
      )}

      {currentChallenge && (
        <div>
          <ChallengeCard
            challenge={currentChallenge}
            index={challengeIndex}
            onRun={handleRun}
            onComplete={handleComplete}
          />
          {tab === 'random' && (
            <button
              onClick={handleNext}
              style={{
                width: '100%',
                padding: 12,
                borderRadius: 12,
                border: '1px solid #39d6ff44',
                backgroundColor: '#39d6ff18',
                color: '#39d6ff',
                fontFamily: "'Fira Code', monospace",
                fontSize: 13,
                cursor: 'pointer',
                marginTop: 8,
              }}
            >
              Skip →
            </button>
          )}
        </div>
      )}
    </motion.div>
  );
}
