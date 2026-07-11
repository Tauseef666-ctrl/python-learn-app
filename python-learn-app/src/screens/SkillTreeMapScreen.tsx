import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/appStore';
import { CHAPTERS } from '../data/chapters';
import MatrixBg from '../components/MatrixBg';
import GlassCard from '../components/GlassCard';
import SkillTreeMap from '../components/SkillTreeMap';

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -24 },
};

export function SkillTreeMapScreen() {
  const navigate = useNavigate();
  const { progress } = useAppStore();
  const [listView, setListView] = useState(false);

  const progressMap: Record<string, 'locked' | 'current' | 'completed'> = {};
  CHAPTERS.forEach((ch) => {
    if (progress.completedChapters.includes(ch.id)) {
      progressMap[ch.id] = 'completed';
    } else if (ch.id === progress.currentChapter) {
      progressMap[ch.id] = 'current';
    } else {
      progressMap[ch.id] = 'locked';
    }
  });

  const chaptersForTree = CHAPTERS.map((ch) => ({ id: ch.id, title: ch.title }));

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

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 16,
        }}
      >
        <h1
          style={{
            fontSize: 24,
            fontWeight: 700,
            color: '#00ff9c',
            textShadow: '0 0 20px #00ff9c66',
          }}
        >
          🌳 Skill Tree
        </h1>
        <button
          onClick={() => setListView(!listView)}
          style={{
            padding: '8px 14px',
            borderRadius: 10,
            border: '1px solid #39d6ff44',
            backgroundColor: '#39d6ff18',
            color: '#39d6ff',
            fontFamily: "'Fira Code', monospace",
            fontSize: 11,
            cursor: 'pointer',
          }}
        >
          {listView ? 'Graph View' : 'List View'}
        </button>
      </div>

      {listView ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {chaptersForTree.map((ch) => {
            const state = progressMap[ch.id];
            const dotColor =
              state === 'completed'
                ? '#00ff9c'
                : state === 'current'
                  ? '#39d6ff'
                  : '#ffffff22';
            return (
              <GlassCard
                key={ch.id}
                onClick={() => navigate(`/chapter/${ch.id}`)}
                hoverable
                glowColor={dotColor}
                style={{ cursor: 'pointer' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 5,
                      backgroundColor: dotColor,
                      boxShadow: `0 0 6px ${dotColor}`,
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      fontSize: 14,
                      color: state === 'locked' ? '#ffffff44' : '#ffffffcc',
                    }}
                  >
                    {ch.title}
                  </span>
                  <span style={{ marginLeft: 'auto', fontSize: 11, color: '#ffffff44' }}>
                    {state === 'completed'
                      ? '✓ Complete'
                      : state === 'current'
                        ? '▶ In Progress'
                        : '🔒 Locked'}
                  </span>
                </div>
              </GlassCard>
            );
          })}
        </div>
      ) : (
        <GlassCard glowColor="#00ff9c" style={{ padding: 8 }}>
          <SkillTreeMap chapters={chaptersForTree} progress={progressMap} />
        </GlassCard>
      )}

      <GlassCard
        glowColor="#39d6ff"
        style={{ marginTop: 16, textAlign: 'center' }}
      >
        <p style={{ fontSize: 12, color: '#ffffff88', marginBottom: 8 }}>
          Chapter Progress
        </p>
        <p style={{ fontSize: 22, fontWeight: 700, color: '#39d6ff' }}>
          {progress.completedChapters.length} / {CHAPTERS.length}
        </p>
        <p style={{ fontSize: 11, color: '#ffffff66', marginTop: 4 }}>
          {Math.round((progress.completedChapters.length / CHAPTERS.length) * 100)}% Complete
        </p>
      </GlassCard>
    </motion.div>
  );
}
