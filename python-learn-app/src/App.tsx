import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { SplashScreen } from './screens/Splash'
import { HomeScreen } from './screens/Home'
import { ChaptersScreen } from './screens/Chapters'
import { ChapterDetailScreen } from './screens/ChapterDetail'
import { PracticeArenaScreen } from './screens/Practice'
import { BossLevelScreen } from './screens/Boss'
import { ProfileScreen } from './screens/Profile'
import { SettingsScreen } from './screens/Settings'
import { SkillTreeMapScreen } from './screens/SkillTreeMapScreen'
import { BottomNav } from './components/BottomNav'
import { useAppStore } from './store/appStore'
import { themes } from './data/themes'

export default function App() {
  const location = useLocation()
  const hideNav = location.pathname === '/splash'
  const activeTheme = useAppStore(s => s.settings.activeTheme)
  const loadProgress = useAppStore(s => s.loadProgress)

  useEffect(() => { loadProgress() }, [loadProgress])

  useEffect(() => {
    const theme = themes[activeTheme] || themes.default
    const root = document.documentElement
    root.style.setProperty('--accent-green', theme.accent)
    root.style.setProperty('--accent-cyan', theme.cyan)
    root.style.setProperty('--bg-primary', theme.bg)
    root.style.setProperty('--accent-green-dim', theme.accent + '33')
    root.style.setProperty('--accent-cyan-dim', theme.cyan + '33')
    root.style.setProperty('--shadow-glow', `0 0 20px ${theme.accent}33`)
  }, [activeTheme])

  return (
    <div className="app" style={{ minHeight: '100vh' }}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/splash" element={<SplashScreen />} />
          <Route path="/home" element={<HomeScreen />} />
          <Route path="/chapters" element={<ChaptersScreen />} />
          <Route path="/chapter/:id" element={<ChapterDetailScreen />} />
          <Route path="/practice" element={<PracticeArenaScreen />} />
          <Route path="/boss" element={<BossLevelScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />
          <Route path="/settings" element={<SettingsScreen />} />
          <Route path="/skilltree" element={<SkillTreeMapScreen />} />
        </Routes>
      </AnimatePresence>
      {!hideNav && <BottomNav />}
    </div>
  )
}
