import { useState } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/appStore';
import { CHAPTERS } from '../data/chapters';
import MatrixBg from '../components/MatrixBg';
import GlassCard from '../components/GlassCard';
import TerminalText from '../components/TerminalText';
import ChallengeCard from '../components/ChallengeCard';
import QuizQuestion from '../components/QuizQuestion';
import FunTaskCard from '../components/FunTaskCard';
import ProgressBar from '../components/ProgressBar';
import { runPythonCode } from '../utils/pyodide';

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -24 },
};

type Tab = 'theory' | 'examples' | 'challenges' | 'quiz' | 'funtask';

export function ChapterDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    progress,
    completeTheory,
    completeChallenge,
    setQuizScore,
    completeFunTask,
    addXP,
  } = useAppStore();

  const chapter = CHAPTERS.find((c) => c.id === id);
  const [tab, setTab] = useState<Tab>('theory');
  const [theoryPage, setTheoryPage] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<boolean[]>([]);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [funTaskStarted, setFunTaskStarted] = useState(false);

  if (!chapter) {
    return (
      <motion.div
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        style={{
          minHeight: '100vh',
          backgroundColor: '#0a0e14',
          padding: '24px 16px 100px',
          fontFamily: "'Fira Code', monospace",
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <GlassCard>
          <p style={{ color: '#ff4444', fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Chapter Not Found</p>
          <p style={{ color: '#ffffff88', fontSize: 13 }}>The chapter "{id}" does not exist.</p>
          <button
            onClick={() => navigate('/chapters')}
            style={{
              marginTop: 16,
              padding: '10px 20px',
              borderRadius: 12,
              border: '1px solid #39d6ff44',
              backgroundColor: '#39d6ff18',
              color: '#39d6ff',
              fontFamily: "'Fira Code', monospace",
              cursor: 'pointer',
              width: '100%',
            }}
          >
            ← Back to Chapters
          </button>
        </GlassCard>
      </motion.div>
    );
  }

  const cp = progress.chapterProgress[chapter.id];
  const partsDone = [
    cp?.theoryDone ?? false,
    (cp?.challengesCompleted?.length ?? 0) > 0,
    (cp?.quizScore ?? 0) > 0,
    cp?.funTaskDone ?? false,
  ];
  const chPct = partsDone.filter(Boolean).length * 25;

  const tabs: { key: Tab; label: string }[] = [
    { key: 'theory', label: 'Theory' },
    { key: 'examples', label: 'Examples' },
    { key: 'challenges', label: 'Challenges' },
    { key: 'quiz', label: 'Quiz' },
    { key: 'funtask', label: 'Fun Task' },
  ];

  const handleChallengeRun = async (code: string) => {
    const result = await runPythonCode(code);
    return result;
  };

  const handleChallengeComplete = (challengeId: string) => {
    completeChallenge(chapter.id, challengeId);
  };

  const handleQuizAnswer = (correct: boolean) => {
    setQuizAnswers((prev) => [...prev, correct]);
  };

  const handleQuizSubmit = () => {
    const score = Math.round((quizAnswers.filter(Boolean).length / quizAnswers.length) * 100);
    setQuizScore(chapter.id, score);
    setQuizSubmitted(true);
  };

  const handleFunTaskComplete = () => {
    completeFunTask(chapter.id);
    addXP(chapter.xpReward);
    setFunTaskStarted(true);
  };

  const allComplete = partsDone.every(Boolean);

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

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
        <button
          onClick={() => navigate('/chapters')}
          style={{
            background: 'none',
            border: 'none',
            color: '#39d6ff',
            fontSize: 20,
            cursor: 'pointer',
            padding: 4,
          }}
        >
          ←
        </button>
        <div style={{ flex: 1 }}>
          <p style={{ fontSize: 11, color: '#ffffff66' }}>Chapter {chapter.index + 1}</p>
          <h1
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: '#ffffff',
              textShadow: '0 0 20px #00ff9c44',
            }}
          >
            {chapter.title}
          </h1>
        </div>
      </div>

      {chapter.isBossCheckpoint && (
        <GlassCard
          glowColor="#ff4444"
          style={{
            marginBottom: 16,
            border: '1px solid #ff444444',
            textAlign: 'center',
          }}
        >
          <p style={{ fontSize: 14, color: '#ff4444', fontWeight: 700 }}>
            👾 BOSS CHECKPOINT — Master this chapter to proceed!
          </p>
        </GlassCard>
      )}

      <ProgressBar value={chPct} label="Completion" style={{ marginBottom: 16 }} />

      <div style={{ display: 'flex', gap: 6, marginBottom: 20, overflowX: 'auto', paddingBottom: 4 }}>
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => {
              setTab(t.key);
              setQuizAnswers([]);
              setQuizSubmitted(false);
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
              transition: 'all 0.2s',
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'theory' && (
        <div>
          {chapter.theory.map((page, i) => (
            <GlassCard key={i} style={{ marginBottom: 12 }} glowColor="#39d6ff">
              {i === 0 && theoryPage === 0 ? (
                <>
                  <h3 style={{ fontSize: 16, fontWeight: 600, color: '#39d6ff', marginBottom: 8 }}>
                    {page.title}
                  </h3>
                  <div style={{ marginBottom: 8 }}>
                    <TerminalText
                      text={page.content.slice(0, 120) + '...'}
                      speed={15}
                      onComplete={() => {}}
                    />
                  </div>
                  <p style={{ color: '#ffffff99', fontSize: 13, lineHeight: 1.6 }}>{page.content}</p>
                </>
              ) : (
                <>
                  <h3 style={{ fontSize: 16, fontWeight: 600, color: '#39d6ff', marginBottom: 8 }}>
                    {page.title}
                  </h3>
                  <p style={{ color: '#ffffffcc', fontSize: 13, lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
                    {page.content}
                  </p>
                </>
              )}
              {page.codeExample && (
                <pre
                  style={{
                    marginTop: 12,
                    backgroundColor: '#00000044',
                    borderRadius: 10,
                    padding: 12,
                    fontSize: 12,
                    color: '#00ff9c',
                    overflowX: 'auto',
                    fontFamily: "'Fira Code', monospace",
                    lineHeight: 1.5,
                  }}
                >
                  {page.codeExample}
                </pre>
              )}
            </GlassCard>
          ))}
          {theoryPage < chapter.theory.length - 1 && (
            <button
              onClick={() => setTheoryPage((p) => p + 1)}
              style={{
                width: '100%',
                padding: 12,
                borderRadius: 12,
                border: '1px solid #00ff9c44',
                backgroundColor: '#00ff9c18',
                color: '#00ff9c',
                fontFamily: "'Fira Code', monospace",
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              Next →
            </button>
          )}
          {!cp?.theoryDone && (
            <button
              onClick={() => {
                completeTheory(chapter.id);
                addXP(50);
              }}
              style={{
                width: '100%',
                padding: 12,
                borderRadius: 12,
                border: '1px solid #ffd70044',
                backgroundColor: '#ffd70018',
                color: '#ffd700',
                fontFamily: "'Fira Code', monospace",
                fontSize: 13,
                cursor: 'pointer',
                marginTop: 8,
              }}
            >
              ✓ Mark Theory as Complete (+50 XP)
            </button>
          )}
        </div>
      )}

      {tab === 'examples' && (
        <div>
          {chapter.examples.map((ex, i) => (
            <GlassCard key={i} style={{ marginBottom: 12 }} glowColor="#ffd700">
              <h3 style={{ fontSize: 15, fontWeight: 600, color: '#ffd700', marginBottom: 4 }}>
                {ex.title}
              </h3>
              <p style={{ fontSize: 12, color: '#ffffff99', marginBottom: 8 }}>{ex.description}</p>
              <pre
                style={{
                  backgroundColor: '#00000044',
                  borderRadius: 10,
                  padding: 12,
                  fontSize: 12,
                  color: '#00ff9c',
                  overflowX: 'auto',
                  fontFamily: "'Fira Code', monospace",
                  lineHeight: 1.5,
                  marginBottom: 8,
                }}
              >
                {ex.code}
              </pre>
              <div
                style={{
                  backgroundColor: '#0a0e14',
                  borderRadius: 8,
                  padding: 10,
                  border: '1px solid #39d6ff22',
                }}
              >
                <p style={{ fontSize: 10, color: '#39d6ff88', marginBottom: 4 }}>Output:</p>
                <pre
                  style={{
                    fontSize: 12,
                    color: '#39d6ff',
                    fontFamily: "'Fira Code', monospace",
                    margin: 0,
                  }}
                >
                  {ex.output}
                </pre>
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      {tab === 'challenges' && (
        <div>
          {chapter.challenges.map((challenge, i) => (
            <div key={i} style={{ marginBottom: 16 }}>
              <ChallengeCard
                challenge={challenge}
                index={i}
                onRun={async (code) => {
                  const { output, error } = await runPythonCode(code);
                  return output || error || '';
                }}
                onComplete={() => handleChallengeComplete(`${chapter.id}-${i}`)}
              />
            </div>
          ))}
        </div>
      )}

      {tab === 'quiz' && (
        <div>
          {chapter.quiz.map((q, i) => (
            <div key={i} style={{ marginBottom: 12 }}>
              <QuizQuestion
                question={q}
                onAnswer={(correct) => handleQuizAnswer(correct)}
                disabled={quizSubmitted}
              />
            </div>
          ))}
          {!quizSubmitted && quizAnswers.length === chapter.quiz.length && (
            <button
              onClick={handleQuizSubmit}
              style={{
                width: '100%',
                padding: 14,
                borderRadius: 12,
                border: '1px solid #00ff9c44',
                backgroundColor: '#00ff9c18',
                color: '#00ff9c',
                fontFamily: "'Fira Code', monospace",
                fontSize: 14,
                fontWeight: 600,
                cursor: 'pointer',
                marginTop: 8,
              }}
            >
              📊 Submit Quiz
            </button>
          )}
          {quizSubmitted && (
            <GlassCard glowColor="#00ff9c" style={{ marginTop: 12, textAlign: 'center' }}>
              <p style={{ fontSize: 18, color: '#00ff9c', fontWeight: 700 }}>
                Score: {quizAnswers.filter(Boolean).length}/{quizAnswers.length}
              </p>
              <p style={{ fontSize: 12, color: '#ffffff88', marginTop: 4 }}>
                +{Math.round((quizAnswers.filter(Boolean).length / quizAnswers.length) * 100)} XP
              </p>
            </GlassCard>
          )}
        </div>
      )}

      {tab === 'funtask' && (
        <div>
          <FunTaskCard
            funTask={chapter.funTask}
            onStart={() => {
              setFunTaskStarted(true);
              handleFunTaskComplete();
            }}
          />
          {funTaskStarted && (
            <GlassCard glowColor="#00ff9c" style={{ marginTop: 12, textAlign: 'center' }}>
              <p style={{ fontSize: 16, color: '#00ff9c', fontWeight: 700 }}>
                ✅ Fun Task Completed!
              </p>
              <p style={{ fontSize: 12, color: '#ffffff88' }}>+{chapter.xpReward} XP earned</p>
            </GlassCard>
          )}
        </div>
      )}

      {allComplete && (
        <GlassCard
          glowColor="#00ff9c"
          style={{
            marginTop: 20,
            textAlign: 'center',
            border: '1px solid #00ff9c44',
          }}
        >
          <p style={{ fontSize: 18, color: '#00ff9c', fontWeight: 700, marginBottom: 4 }}>
            🎉 Chapter Complete!
          </p>
          <p style={{ fontSize: 12, color: '#ffffff88' }}>
            Total XP earned: {chapter.xpReward}
          </p>
          <button
            onClick={() => {
              const next = CHAPTERS.find((c) => c.index === chapter.index + 1);
              if (next) navigate(`/chapter/${next.id}`);
            }}
            style={{
              marginTop: 12,
              padding: '10px 24px',
              borderRadius: 12,
              border: '1px solid #00ff9c44',
              backgroundColor: '#00ff9c18',
              color: '#00ff9c',
              fontFamily: "'Fira Code', monospace",
              cursor: 'pointer',
            }}
          >
            Next Chapter →
          </button>
        </GlassCard>
      )}
    </motion.div>
  );
}
