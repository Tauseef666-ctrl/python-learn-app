import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

const items = [
  { to: '/home', label: 'Home', icon: '🏠' },
  { to: '/chapters', label: 'Chapters', icon: '📚' },
  { to: '/skilltree', label: 'Skill Tree', icon: '🌳' },
  { to: '/practice', label: 'Practice', icon: '⚔️' },
  { to: '/boss', label: 'Boss', icon: '👾' },
  { to: '/profile', label: 'Profile', icon: '👤' },
];

export default function BottomNav() {
  return (
    <motion.nav
      initial={{ y: 80 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      className="fixed bottom-0 left-0 right-0 z-50 flex justify-around items-center px-2 py-2 backdrop-blur-xl bg-[#0a0e14]/80 border-t border-white/10"
      style={{ fontFamily: "'Fira Code', monospace" }}
    >
      {items.map(({ to, label, icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl transition-all duration-200 text-xs ${
              isActive
                ? 'text-[#00ff9c] drop-shadow-[0_0_8px_#00ff9c]'
                : 'text-white/40 hover:text-white/70'
            }`
          }
        >
          <span className="text-lg">{icon}</span>
          <span>{label}</span>
        </NavLink>
      ))}
    </motion.nav>
  );
}
