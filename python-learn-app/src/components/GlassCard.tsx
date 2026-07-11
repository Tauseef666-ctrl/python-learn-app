import { motion } from 'framer-motion';
import type { ReactNode, CSSProperties } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  style?: CSSProperties;
  hoverable?: boolean;
  glowColor?: string;
}

export default function GlassCard({
  children,
  className = '',
  onClick,
  style,
  hoverable = true,
  glowColor = '#00ff9c',
}: GlassCardProps) {
  return (
    <motion.div
      whileHover={hoverable ? { scale: 1.02 } : undefined}
      whileTap={hoverable ? { scale: 0.98 } : undefined}
      className={`rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 p-5 ${className}`}
      onClick={onClick}
      style={{
        ...style,
        boxShadow: `0 0 30px ${glowColor}22, 0 4px 20px rgba(0,0,0,0.3)`,
      }}
    >
      {children}
    </motion.div>
  );
}
