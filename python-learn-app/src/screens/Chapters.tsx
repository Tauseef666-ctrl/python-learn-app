import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/appStore';
import { CHAPTERS } from '../data/chapters';
import MatrixBg from '../components/MatrixBg';
import GlassCard from '../components/GlassCard';

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -24 },
};

export function Chapters() {
  const navigate = useNavigate();
  const { progress, settings } = useAppStore();
  const [search, setSearch] = useState('');
  const [sequential, setSequential] = useState(!settings.freeRoam);

  const isUnlocked = (index: number): boolean => {
    if (index === 0) return true;
    if (!sequential) return true;
    const prev = CHAPTERS[index - 1];
    if (!prev) return true;
    return progress.completedChapters.includes(prev.id);
  };

  const isCompleted = (id: string): boolean =>
    progress.completedChapters.includes(id);

  const filtered = CHAPTERS.filter(
    (ch) =>
      ch.title.toLowerCase().includes(search.toLowerCase()) ||
      ch.id.toLowerCase().includes(search.toLowerCase())
  );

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
        📚 Chapters
      </h1>

      <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search chapters..."
          style={{
            flex: 1,
            padding: '10px 14px',
            borderRadius: 12,
            border: '1px solid #ffffff22',
            backgroundColor: '#ffffff08',
            color: '#ffffff',
            fontFamily: "'Fira Code', monospace",
            fontSize: 13,
            outline: 'none',
          }}
        />
        <button
          onClick={() => setSequential(!sequential)}
          style={{
            padding: '10px 14px',
            borderRadius: 12,
            border: '1px solid #00ff9c44',
            backgroundColor: sequential ? '#00ff9c18' : '#39d6ff18',
            color: sequential ? '#00ff9c' : '#39d6ff',
            fontFamily: "'Fira Code', monospace",
            fontSize: 12,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}
        >
          {sequential ? 'Sequential' : 'Free Roam'}
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filtered.map((ch) => {
          const unlocked = isUnlocked(ch.index);
          const completed = isCompleted(ch.id);
          const cp = progress.chapterProgress[ch.id];
          const pct = cp
            ? [cp.theoryDone, cp.challengesCompleted.length > 0, (cp.quizScore ?? 0) > 3, cp.funTaskDone]
                .filter(Boolean).length * 25
            : 0;

          return (
            <GlassCard
              key={ch.id}
              onClick={unlocked ? () => navigate(`/chapter/${ch.id}`) : undefined}
              hoverable={unlocked}
              glowColor={completed ? '#00ff9c' : unlocked ? '#39d6ff' : '#ffffff22'}
              style={{
                opacity: unlocked ? 1 : 0.45,
                cursor: unlocked ? 'pointer' : 'not-allowed',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 22,
                    border: `2px solid ${completed ? '#00ff9c' : unlocked ? '#39d6ff66' : '#ffffff22'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 14,
                    fontWeight: 700,
                    color: completed ? '#00ff9c' : unlocked ? '#39d6ff' : '#ffffff44',
                    position: 'relative',
                    flexShrink: 0,
                  }}
                >
                  {completed ? '✓' : ch.index + 1}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <p
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: completed ? '#00ff9c' : '#ffffff',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {ch.title}
                    </p>
                    {ch.isBossCheckpoint && (
                      <span
                        style={{
                          fontSize: 10,
                          padding: '2px 6px',
                          borderRadius: 6,
                          backgroundColor: '#ff444418',
                          color: '#ff4444',
                          border: '1px solid #ff444444',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        BOSS
                      </span>
                    )}
                  </div>
                  <p style={{ fontSize: 11, color: '#ffffff66', marginTop: 2 }}>
                    {unlocked ? (completed ? 'Completed' : `${pct}% complete`) : '🔒 Locked'}
                  </p>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <p style={{ fontSize: 12, color: '#ffd700' }}>+{ch.xpReward} XP</p>
                  {pct > 0 && !completed && (
                    <p style={{ fontSize: 11, color: '#ffffff66' }}>{pct}%</p>
                  )}
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </motion.div>
  );
}
