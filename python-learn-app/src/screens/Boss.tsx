import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '../store/appStore';
import MatrixBg from '../components/MatrixBg';
import GlassCard from '../components/GlassCard';
import CodeEditor from '../components/CodeEditor';
import ProgressBar from '../components/ProgressBar';
import ConfettiBurst from '../components/ConfettiBurst';
import { runPythonCode } from '../utils/pyodide';

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -24 },
};

const BOSS_LEVELS = [
  {
    title: 'Game Maker Studio',
    description: 'Choose a template to build a complete Python game',
    instruction: 'Select one of the templates below to populate the editor with starter code. Then modify and run it!',
  },
  {
    title: 'Add Scoring',
    description: 'Implement a scoring system for your game',
    instruction: 'Add a variable to track score and display it. The score should increase when the player succeeds.',
  },
  {
    title: 'Add Difficulty',
    description: 'Make your game progressively harder',
    instruction: 'Add logic that increases difficulty as the player progresses (e.g., faster speed, fewer chances).',
  },
  {
    title: 'Add UI Elements',
    description: 'Improve your game with a title screen and game over screen',
    instruction: 'Add print statements to show a title screen and a game over screen with the final score.',
  },
  {
    title: 'Input Handling',
    description: 'Polish how the player interacts with your game',
    instruction: 'Use input() effectively. Add input validation to handle invalid entries gracefully.',
  },
  {
    title: 'Add Power-ups',
    description: 'Create special abilities the player can use',
    instruction: 'Add at least one power-up that gives the player a temporary advantage.',
  },
  {
    title: 'High Score System',
    description: 'Save and display high scores',
    instruction: 'Store the high score in a variable. Display it at the start of each game. Update it when beaten.',
  },
  {
    title: 'Sound Effects (ASCII)',
    description: 'Add visual feedback for game events',
    instruction: 'Add ASCII art or special characters that appear for key events (score, game over, power-up).',
  },
  {
    title: 'Polish & Refactor',
    description: 'Clean up your code and add comments',
    instruction: 'Refactor your code into functions. Add docstrings and comments explaining each part.',
  },
  {
    title: '👾 Boss Judge',
    description: 'Submit your final project for evaluation',
    instruction: 'Your final game will be evaluated against the rubric below. Complete all checks to defeat the boss!',
  },
];

const TEMPLATES = [
  { label: 'Number Guesser', code: `import random

def number_guesser():
    number = random.randint(1, 100)
    attempts = 0
    print("=== NUMBER GUESSER ===")
    print("Guess a number between 1 and 100")
    
    while True:
        try:
            guess = int(input("Your guess: "))
            attempts += 1
            if guess < number:
                print("Too low!")
            elif guess > number:
                print("Too high!")
            else:
                print(f"Correct! You got it in {attempts} attempts!")
                break
        except ValueError:
            print("Please enter a valid number")

number_guesser()` },
  { label: 'Text Adventure', code: `# Text Adventure
def start_adventure():
    print("=== TEXT ADVENTURE ===")
    print("You wake up in a mysterious room.")
    choice = input("Do you go LEFT or RIGHT? ").lower()
    
    if choice == "left":
        print("You find a treasure chest! You Win!")
    elif choice == "right":
        print("A dragon appears! Game Over!")
    else:
        print("You wander aimlessly...")

start_adventure()` },
  { label: 'RPS', code: `import random

def rock_paper_scissors():
    choices = ["rock", "paper", "scissors"]
    score = 0
    
    print("=== ROCK PAPER SCISSORS ===")
    for round in range(5):
        player = input("Rock, Paper, or Scissors? ").lower()
        if player not in choices:
            print("Invalid choice!")
            continue
        computer = random.choice(choices)
        print(f"Computer chose: {computer}")
        
        if player == computer:
            print("Tie!")
        elif (
            (player == "rock" and computer == "scissors") or
            (player == "paper" and computer == "rock") or
            (player == "scissors" and computer == "paper")
        ):
            print("You win!")
            score += 1
        else:
            print("You lose!")
    
    print(f"Final score: {score}/5")

rock_paper_scissors()` },
  { label: 'Quiz Game', code: `def quiz_game():
    questions = [
        {"q": "What is 2+2?", "a": "4"},
        {"q": "What color is the sky?", "a": "blue"},
        {"q": "Is Python a snake?", "a": "yes"},
    ]
    score = 0
    
    print("=== QUIZ GAME ===")
    for i, q in enumerate(questions, 1):
        answer = input(f"Q{i}: {q['q']} ").lower()
        if answer == q['a']:
            print("Correct!")
            score += 1
        else:
            print(f"Wrong! Answer: {q['a']}")
    
    print(f"Final score: {score}/{len(questions)}")

quiz_game()` },
  { label: 'Tic-Tac-Toe', code: `def print_board(board):
    for row in board:
        print(" | ".join(row))
        print("-" * 9)

def check_winner(board):
    for row in board:
        if row[0] == row[1] == row[2] != " ":
            return row[0]
    for col in range(3):
        if board[0][col] == board[1][col] == board[2][col] != " ":
            return board[0][col]
    if board[0][0] == board[1][1] == board[2][2] != " ":
        return board[0][0]
    if board[0][2] == board[1][1] == board[2][0] != " ":
        return board[0][2]
    return None

def tic_tac_toe():
    board = [[" "]*3 for _ in range(3)]
    player = "X"
    
    print("=== TIC-TAC-TOE ===")
    for turn in range(9):
        print_board(board)
        try:
            row = int(input(f"Player {player}, row (0-2): "))
            col = int(input(f"Player {player}, col (0-2): "))
            if board[row][col] != " ":
                print("Cell taken!")
                continue
            board[row][col] = player
            winner = check_winner(board)
            if winner:
                print_board(board)
                print(f"Player {winner} wins!")
                return
            player = "O" if player == "X" else "X"
        except (ValueError, IndexError):
            print("Invalid input!")
    
    print_board(board)
    print("It's a tie!")

tic_tac_toe()` },
];

const BOSS_RUBRIC = [
  'Game runs without errors',
  'Scoring system implemented',
  'Difficulty progression works',
  'Input validation present',
  'Game over / restart logic',
  'Code is organized with functions',
  'Comments and docstrings added',
  'User experience is polished',
];

export function Boss() {
  const { bossLevel, setBossLevel, completeBossLevel, appendBossCode, addXP } = useAppStore();
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [running, setRunning] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [rubricChecks, setRubricChecks] = useState<boolean[]>(Array(BOSS_RUBRIC.length).fill(false));
  const [defeated, setDefeated] = useState(false);

  const level = bossLevel.currentBossLevel;

  const handleRun = async () => {
    setRunning(true);
    setError(null);
    setOutput('');
    const result = await runPythonCode(code);
    setOutput(result.output);
    setError(result.error);
    setRunning(false);
  };

  const handleTemplateSelect = (t: typeof TEMPLATES[0]) => {
    setCode(t.code);
  };

  const handleCompleteLevel = () => {
    appendBossCode(code);
    if (level >= 10) {
      const allChecked = rubricChecks.every(Boolean);
      if (!allChecked) return;
    }
    completeBossLevel();
    addXP(200);
    if (level === 10) {
      setShowConfetti(true);
      setDefeated(true);
      setTimeout(() => setShowConfetti(false), 2500);
    }
  };

  const handleExportPy = () => {
    const blob = new Blob([bossLevel.bossProjectCode || code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'boss_project.py';
    a.click();
    URL.revokeObjectURL(url);
  };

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
      <ConfettiBurst active={showConfetti} onComplete={() => {}} />

      <h1
        style={{
          fontSize: 24,
          fontWeight: 700,
          color: '#ff4444',
          textShadow: '0 0 20px #ff444466',
          marginBottom: 16,
        }}
      >
        👾 Boss Level
      </h1>

      <ProgressBar value={level} max={10} label={`Level ${level}/10`} color="#ff4444" />

      <div
        style={{
          display: 'flex',
          gap: 6,
          flexWrap: 'wrap',
          margin: '16px 0',
        }}
      >
        {Array.from({ length: 10 }, (_, i) => (
          <button
            key={i}
            onClick={() => setBossLevel(i + 1)}
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              border: '1px solid',
              borderColor: level === i + 1 ? '#ff4444' : '#ffffff22',
              backgroundColor: level === i + 1 ? '#ff444418' : 'transparent',
              color: level === i + 1 ? '#ff4444' : '#ffffff66',
              fontFamily: "'Fira Code', monospace",
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {i + 1}
          </button>
        ))}
      </div>

      <GlassCard glowColor="#ff4444" style={{ marginBottom: 16 }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: '#ff4444', marginBottom: 4 }}>
          {BOSS_LEVELS[level - 1].title}
        </h3>
        <p style={{ fontSize: 12, color: '#ffffffaa', marginBottom: 8 }}>
          {BOSS_LEVELS[level - 1].description}
        </p>
        <p style={{ fontSize: 12, color: '#39d6ff' }}>💡 {BOSS_LEVELS[level - 1].instruction}</p>
      </GlassCard>

      {level === 1 && (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
          {TEMPLATES.map((t) => (
            <button
              key={t.label}
              onClick={() => handleTemplateSelect(t)}
              style={{
                padding: '8px 14px',
                borderRadius: 10,
                border: '1px solid #00ff9c44',
                backgroundColor: '#00ff9c18',
                color: '#00ff9c',
                fontFamily: "'Fira Code', monospace",
                fontSize: 11,
                cursor: 'pointer',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      )}

      <CodeEditor code={code} onChange={setCode} minHeight="200px" />

      <div style={{ display: 'flex', gap: 10, margin: '12px 0' }}>
        <button
          onClick={handleRun}
          disabled={running || !code.trim()}
          style={{
            flex: 1,
            padding: '10px 0',
            borderRadius: 10,
            border: '1px solid #00ff9c44',
            backgroundColor: '#00ff9c18',
            color: '#00ff9c',
            fontFamily: "'Fira Code', monospace",
            fontSize: 13,
            cursor: running ? 'not-allowed' : 'pointer',
            opacity: running ? 0.5 : 1,
          }}
        >
          {running ? 'Running...' : '▶ Run'}
        </button>
        {level < 10 && (
          <button
            onClick={handleCompleteLevel}
            style={{
              flex: 1,
              padding: '10px 0',
              borderRadius: 10,
              border: '1px solid #ffd70044',
              backgroundColor: '#ffd70018',
              color: '#ffd700',
              fontFamily: "'Fira Code', monospace",
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            Complete Level ✓
          </button>
        )}
      </div>

      {(output || error) && (
        <GlassCard
          glowColor={error ? '#ff4444' : '#00ff9c'}
          style={{ marginBottom: 16 }}
        >
          {output && (
            <pre
              style={{
                fontSize: 12,
                color: '#00ff9c',
                fontFamily: "'Fira Code', monospace",
                whiteSpace: 'pre-wrap',
                margin: 0,
              }}
            >
              {output}
            </pre>
          )}
          {error && (
            <pre
              style={{
                fontSize: 12,
                color: '#ff4444',
                fontFamily: "'Fira Code', monospace",
                whiteSpace: 'pre-wrap',
                margin: 0,
              }}
            >
              {error}
            </pre>
          )}
        </GlassCard>
      )}

      {level === 10 && (
        <GlassCard glowColor="#ff4444" style={{ marginBottom: 16 }}>
          <h4 style={{ fontSize: 14, color: '#ff4444', fontWeight: 700, marginBottom: 12 }}>
            📋 Boss Judge Rubric
          </h4>
          {BOSS_RUBRIC.map((item, i) => (
            <label
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '6px 0',
                fontSize: 12,
                color: rubricChecks[i] ? '#00ff9c' : '#ffffff88',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={rubricChecks[i]}
                onChange={() =>
                  setRubricChecks((prev) => {
                    const next = [...prev];
                    next[i] = !next[i];
                    return next;
                  })
                }
                style={{ accentColor: '#00ff9c' }}
              />
              {item}
            </label>
          ))}
          <button
            onClick={handleCompleteLevel}
            disabled={!rubricChecks.every(Boolean)}
            style={{
              width: '100%',
              padding: 14,
              marginTop: 12,
              borderRadius: 12,
              border: '1px solid #ff444444',
              backgroundColor: '#ff444418',
              color: '#ff4444',
              fontFamily: "'Fira Code', monospace",
              fontSize: 14,
              fontWeight: 700,
              cursor: rubricChecks.every(Boolean) ? 'pointer' : 'not-allowed',
              opacity: rubricChecks.every(Boolean) ? 1 : 0.5,
            }}
          >
            🏆 Defeat Boss!
          </button>
        </GlassCard>
      )}

      {defeated && (
        <GlassCard
          glowColor="#00ff9c"
          style={{
            textAlign: 'center',
            border: '2px solid #00ff9c44',
            marginBottom: 16,
          }}
        >
          <p style={{ fontSize: 24, fontWeight: 700, color: '#00ff9c', marginBottom: 8 }}>
            🎉 BOSS DEFEATED!
          </p>
          <p style={{ fontSize: 13, color: '#ffffffcc', marginBottom: 12 }}>
            Your final project is complete. +200 XP earned!
          </p>
          <button
            onClick={handleExportPy}
            style={{
              padding: '10px 24px',
              borderRadius: 12,
              border: '1px solid #00ff9c44',
              backgroundColor: '#00ff9c18',
              color: '#00ff9c',
              fontFamily: "'Fira Code', monospace",
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            📥 Export .py
          </button>
        </GlassCard>
      )}
    </motion.div>
  );
}
