import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  angle: number;
  velocity: number;
  size: number;
}

const COLORS = ['#00ff9c', '#39d6ff', '#ffd700', '#a855f7'];

interface ConfettiBurstProps {
  active: boolean;
  onComplete?: () => void;
}

export default function ConfettiBurst({ active, onComplete }: ConfettiBurstProps) {
  const [particles, setParticles] = useState<Particle[]>([]);

  const generate = useCallback(() => {
    const arr: Particle[] = [];
    for (let i = 0; i < 50; i++) {
      const angle = Math.random() * Math.PI * 2;
      const velocity = 120 + Math.random() * 280;
      arr.push({
        id: i,
        x: 0,
        y: 0,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        angle,
        velocity,
        size: 4 + Math.random() * 8,
      });
    }
    setParticles(arr);
  }, []);

  useEffect(() => {
    if (active) {
      generate();
      const timer = setTimeout(() => {
        setParticles([]);
        onComplete?.();
      }, 2000);
      return () => clearTimeout(timer);
    } else {
      setParticles([]);
    }
  }, [active, generate, onComplete]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
      <AnimatePresence>
        {particles.map((p) => {
          const dx = Math.cos(p.angle) * p.velocity;
          const dy = Math.sin(p.angle) * p.velocity + 300;
          return (
            <motion.div
              key={p.id}
              initial={{ x: '50vw', y: '50vh', opacity: 1, scale: 1 }}
              animate={{
                x: `calc(50vw + ${dx}px)`,
                y: `calc(50vh + ${dy}px)`,
                opacity: 0,
                scale: 0,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.8, ease: 'easeOut' }}
              className="absolute rounded-full"
              style={{
                width: p.size,
                height: p.size,
                backgroundColor: p.color,
                boxShadow: `0 0 6px ${p.color}`,
              }}
            />
          );
        })}
      </AnimatePresence>
    </div>
  );
}
