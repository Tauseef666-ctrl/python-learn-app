import { create } from 'zustand';
import { getLevelFromXP } from '../data/chapters';
import type { ChapterProgress } from '../data/chapters';
import { themes } from '../data/themes';
import {
  getProgress,
  saveProgress,
  getSettings,
  saveSettings,
  clearAll,
} from '../utils/db';
import type { SavedProgress, SavedSettings } from '../utils/db';

interface ProgressState {
  currentChapter: string;
  completedChapters: string[];
  chapterProgress: Record<string, ChapterProgress>;
  totalXP: number;
  level: number;
  streak: number;
  lastActiveDate: string | null;
  badges: string[];
  easterEggUnlocked: boolean;
  lastResults: number[];
  codeGolfRecords: Record<string, number>;
}

interface SettingsState {
  freeRoam: boolean;
  fontSize: number;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  activeTheme: string;
  codeGolfEnabled: boolean;
}

interface BossLevelState {
  unlocked: boolean;
  currentBossLevel: number;
  bossProjectCode: string;
}

interface AppState {
  progress: ProgressState;
  settings: SettingsState;
  bossLevel: BossLevelState;

  setCurrentChapter: (id: string) => void;
  completeTheory: (chapterId: string) => void;
  completeChallenge: (chapterId: string, challengeId: string) => void;
  setQuizScore: (chapterId: string, score: number) => void;
  completeFunTask: (chapterId: string) => void;
  addXP: (amount: number) => void;
  updateStreak: () => void;
  setFreeRoam: (enabled: boolean) => void;
  setFontSize: (size: number) => void;
  setSoundEnabled: (enabled: boolean) => void;
  setHapticsEnabled: (enabled: boolean) => void;
  setActiveTheme: (theme: string) => void;
  setCodeGolfEnabled: (enabled: boolean) => void;
  unlockBossLevel: () => void;
  setBossLevel: (level: number) => void;
  appendBossCode: (code: string) => void;
  completeBossLevel: () => void;
  addBadge: (badge: string) => void;
  resetProgress: () => void;
  loadProgress: () => void;
  setEasterEggUnlocked: () => void;
  recordChallengeResult: (success: 0 | 1) => void;
  recordCodeGolfScore: (challengeId: string, length: number) => void;
}

function defaultProgress(): ProgressState {
  return {
    currentChapter: 'ch1',
    completedChapters: [],
    chapterProgress: {},
    totalXP: 0,
    level: 1,
    streak: 0,
    lastActiveDate: null,
    badges: [],
    easterEggUnlocked: false,
    lastResults: [],
    codeGolfRecords: {},
  };
}

function defaultSettings(): SettingsState {
  return {
    freeRoam: false,
    fontSize: 16,
    soundEnabled: true,
    hapticsEnabled: true,
    activeTheme: 'default',
    codeGolfEnabled: false,
  };
}

function defaultBossLevel(): BossLevelState {
  return {
    unlocked: false,
    currentBossLevel: 1,
    bossProjectCode: '',
  };
}

function mergeProgress(saved: SavedProgress): ProgressState {
  return {
    ...defaultProgress(),
    ...saved,
    level: getLevelFromXP(saved.totalXP ?? 0),
  };
}

function mergeSettings(saved: SavedSettings): SettingsState {
  return { ...defaultSettings(), ...saved };
}

export const useAppStore = create<AppState>()((set) => ({
    progress: defaultProgress(),
    settings: defaultSettings(),
    bossLevel: defaultBossLevel(),

    setCurrentChapter: (id) =>
      set((s) => ({ progress: { ...s.progress, currentChapter: id } })),

    completeTheory: (chapterId) =>
      set((s) => {
        const cp = { ...s.progress.chapterProgress[chapterId], theoryDone: true } as ChapterProgress;
        const chapterProgress = { ...s.progress.chapterProgress, [chapterId]: cp };
        return { progress: { ...s.progress, chapterProgress } };
      }),

    completeChallenge: (chapterId, challengeId) =>
      set((s) => {
        const prev = s.progress.chapterProgress[chapterId];
        const challengesCompleted = prev?.challengesCompleted
          ? [...new Set([...prev.challengesCompleted, challengeId])]
          : [challengeId];
        const cp: ChapterProgress = {
          theoryDone: prev?.theoryDone ?? false,
          challengesCompleted,
          quizScore: prev?.quizScore ?? 0,
          funTaskDone: prev?.funTaskDone ?? false,
          xpEarned: (prev?.xpEarned ?? 0) + 50,
        };
        const chapterProgress = { ...s.progress.chapterProgress, [chapterId]: cp };
        return { progress: { ...s.progress, chapterProgress } };
      }),

    setQuizScore: (chapterId, score) =>
      set((s) => {
        const prev = s.progress.chapterProgress[chapterId];
        const cp: ChapterProgress = {
          theoryDone: prev?.theoryDone ?? false,
          challengesCompleted: prev?.challengesCompleted ?? [],
          quizScore: Math.max(prev?.quizScore ?? 0, score),
          funTaskDone: prev?.funTaskDone ?? false,
          xpEarned: (prev?.xpEarned ?? 0) + Math.round(score * 2),
        };
        const chapterProgress = { ...s.progress.chapterProgress, [chapterId]: cp };
        return { progress: { ...s.progress, chapterProgress } };
      }),

    completeFunTask: (chapterId) =>
      set((s) => {
        const prev = s.progress.chapterProgress[chapterId];
        const cp: ChapterProgress = {
          theoryDone: prev?.theoryDone ?? false,
          challengesCompleted: prev?.challengesCompleted ?? [],
          quizScore: prev?.quizScore ?? 0,
          funTaskDone: true,
          xpEarned: (prev?.xpEarned ?? 0) + 100,
        };
        const chapterProgress = { ...s.progress.chapterProgress, [chapterId]: cp };
        return { progress: { ...s.progress, chapterProgress } };
      }),

    addXP: (amount) =>
      set((s) => {
        const totalXP = s.progress.totalXP + amount;
        return { progress: { ...s.progress, totalXP, level: getLevelFromXP(totalXP) } };
      }),

    updateStreak: () =>
      set((s) => {
        const today = new Date().toISOString().split('T')[0];
        const last = s.progress.lastActiveDate;
        let streak = s.progress.streak;
        if (last === today) return s;
        if (last) {
          const diff = (new Date(today).getTime() - new Date(last).getTime()) / (1000 * 60 * 60 * 24);
          streak = diff === 1 ? streak + 1 : diff === 0 ? streak : 0;
        } else {
          streak = 1;
        }
        return { progress: { ...s.progress, streak, lastActiveDate: today } };
      }),

    setFreeRoam: (enabled) =>
      set((s) => ({ settings: { ...s.settings, freeRoam: enabled } })),

    setFontSize: (size) =>
      set((s) => ({ settings: { ...s.settings, fontSize: size } })),

    setSoundEnabled: (enabled) =>
      set((s) => ({ settings: { ...s.settings, soundEnabled: enabled } })),

    setHapticsEnabled: (enabled) =>
      set((s) => ({ settings: { ...s.settings, hapticsEnabled: enabled } })),

    setActiveTheme: (theme) =>
      set((s) => ({
        settings: {
          ...s.settings,
          activeTheme: themes[theme] ? theme : 'default',
        },
      })),

    setCodeGolfEnabled: (enabled) =>
      set((s) => ({ settings: { ...s.settings, codeGolfEnabled: enabled } })),

    unlockBossLevel: () =>
      set((s) => ({ bossLevel: { ...s.bossLevel, unlocked: true } })),

    setBossLevel: (level) =>
      set((s) => ({
        bossLevel: {
          ...s.bossLevel,
          currentBossLevel: Math.max(1, Math.min(10, level)),
        },
      })),

    appendBossCode: (code) =>
      set((s) => ({
        bossLevel: { ...s.bossLevel, bossProjectCode: s.bossLevel.bossProjectCode + code },
      })),

    completeBossLevel: () =>
      set((s) => {
        const nextLevel = s.bossLevel.currentBossLevel + 1;
        const unlocked = nextLevel <= 10;
        return {
          bossLevel: {
            unlocked,
            currentBossLevel: unlocked ? nextLevel : 10,
            bossProjectCode: '',
          },
          progress: {
            ...s.progress,
            totalXP: s.progress.totalXP + 200,
            level: getLevelFromXP(s.progress.totalXP + 200),
          },
        };
      }),

    addBadge: (badge) =>
      set((s) => ({
        progress: {
          ...s.progress,
          badges: s.progress.badges.includes(badge) ? s.progress.badges : [...s.progress.badges, badge],
        },
      })),

    resetProgress: () =>
      set(() => {
        clearAll();
        return {
          progress: defaultProgress(),
          settings: defaultSettings(),
          bossLevel: defaultBossLevel(),
        };
      }),

    loadProgress: () =>
      set(() => ({
        progress: mergeProgress(getProgress()),
        settings: mergeSettings(getSettings()),
        bossLevel: defaultBossLevel(),
      })),

    setEasterEggUnlocked: () =>
      set((s) => ({ progress: { ...s.progress, easterEggUnlocked: true } })),

    recordChallengeResult: (success) =>
      set((s) => {
        const lastResults = [...s.progress.lastResults, success].slice(-5);
        return { progress: { ...s.progress, lastResults } };
      }),

    recordCodeGolfScore: (challengeId, length) =>
      set((s) => {
        const prev = s.progress.codeGolfRecords[challengeId];
        if (prev !== undefined && prev <= length) return s;
        return {
          progress: {
            ...s.progress,
            codeGolfRecords: { ...s.progress.codeGolfRecords, [challengeId]: length },
          },
        };
      }),
}));

useAppStore.subscribe(() => {
  const state = useAppStore.getState();
  const { progress, settings } = state;
  saveProgress({
    currentChapter: progress.currentChapter,
    completedChapters: progress.completedChapters,
    chapterProgress: progress.chapterProgress,
    totalXP: progress.totalXP,
    streak: progress.streak,
    lastActiveDate: progress.lastActiveDate,
    badges: progress.badges,
    easterEggUnlocked: progress.easterEggUnlocked,
    lastResults: progress.lastResults,
    codeGolfRecords: progress.codeGolfRecords,
  });
  saveSettings({
    freeRoam: settings.freeRoam,
    fontSize: settings.fontSize,
    soundEnabled: settings.soundEnabled,
    hapticsEnabled: settings.hapticsEnabled,
    activeTheme: settings.activeTheme,
    codeGolfEnabled: settings.codeGolfEnabled,
  });
});
