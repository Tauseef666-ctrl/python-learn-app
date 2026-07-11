import { useRef, useEffect, useState } from 'react';

interface Chapter {
  id: string;
  title: string;
}

interface Progress {
  [chapterId: string]: 'locked' | 'current' | 'completed';
}

interface SkillTreeMapProps {
  chapters: Chapter[];
  progress: Progress;
}

export default function SkillTreeMap({ chapters, progress }: SkillTreeMapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [viewMode, setViewMode] = useState<'graph' | 'list'>('graph');

  useEffect(() => {
    if (viewMode !== 'graph') return;
    const canvas = canvasRef.current;
    if (!canvas || chapters.length === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const w = rect.width;
    const h = rect.height;
    const radius = 30;
    const levelGap = 100;
    const nodeGap = 90;

    const levels: Chapter[][] = [];
    let row: Chapter[] = [];
    chapters.forEach((ch, i) => {
      row.push(ch);
      if ((i + 1) % 3 === 0 || i === chapters.length - 1) {
        levels.push(row);
        row = [];
      }
    });

    const positions: { x: number; y: number }[] = [];

    levels.forEach((level, li) => {
      const totalW = level.length * nodeGap;
      const startX = (w - totalW) / 2 + nodeGap / 2;
      level.forEach((ch, ci) => {
        positions.push({
          x: startX + ci * nodeGap,
          y: 60 + li * levelGap,
        });
      });
    });

    let animId: number;
    let phase = 0;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      phase = (phase + 0.02) % (Math.PI * 2);

      chapters.forEach((ch, i) => {
        const p = positions[i];
        if (!p) return;
        const state = progress[ch.id] || 'locked';

        if (i > 0) {
          const prev = positions[i - 1];
          if (prev) {
            const pulse = state === 'current' ? Math.sin(phase) * 0.5 + 0.5 : 0.3;
            ctx.beginPath();
            ctx.moveTo(prev.x, prev.y);
            ctx.lineTo(p.x, p.y);
            ctx.strokeStyle =
              state === 'completed'
                ? 'rgba(0, 255, 156, 0.6)'
                : state === 'current'
                  ? `rgba(57, 214, 255, ${0.2 + pulse * 0.4})`
                  : 'rgba(255, 255, 255, 0.08)';
            ctx.lineWidth = state === 'current' ? 2 + pulse : 1.5;
            ctx.shadowColor =
              state === 'completed'
                ? '#00ff9c'
                : state === 'current'
                  ? '#39d6ff'
                  : 'transparent';
            ctx.shadowBlur = state === 'current' ? 10 : 0;
            ctx.stroke();
            ctx.shadowBlur = 0;
          }
        }

        let color: string;
        let glow: string;
        if (state === 'completed') {
          color = '#00ff9c';
          glow = 'rgba(0, 255, 156, 0.5)';
        } else if (state === 'current') {
          const pulse = Math.sin(phase) * 0.3 + 0.7;
          color = `rgba(57, 214, 255, ${pulse})`;
          glow = `rgba(57, 214, 255, ${pulse * 0.4})`;
        } else {
          color = 'rgba(255, 255, 255, 0.15)';
          glow = 'transparent';
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fillStyle =
          state === 'locked' ? 'rgba(255, 255, 255, 0.03)' : 'rgba(255, 255, 255, 0.06)';
        ctx.fill();
        ctx.strokeStyle = color;
        ctx.lineWidth = state === 'locked' ? 1 : 2;
        ctx.shadowColor = glow;
        ctx.shadowBlur = state === 'current' ? 20 : 10;
        ctx.stroke();
        ctx.shadowBlur = 0;

        ctx.fillStyle = color;
        ctx.font = '10px "Fira Code", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        const title = ch.title.length > 12 ? ch.title.slice(0, 11) + '…' : ch.title;
        ctx.fillText(title, p.x, p.y + radius + 16);
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => cancelAnimationFrame(animId);
  }, [chapters, progress, viewMode]);

  if (viewMode === 'list') {
    return (
      <div className="space-y-3">
        <div className="flex justify-end mb-2">
          <button
            onClick={() => setViewMode('graph')}
            className="text-xs text-[#39d6ff] font-mono hover:underline"
          >
            Switch to Graph View
          </button>
        </div>
        {chapters.map((ch) => {
          const state = progress[ch.id] || 'locked';
          const dotColor =
            state === 'completed'
              ? '#00ff9c'
              : state === 'current'
                ? '#39d6ff'
                : '#ffffff22';
          return (
            <div key={ch.id} className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/5">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: dotColor, boxShadow: `0 0 6px ${dotColor}` }}
              />
              <span
                className={`font-mono text-sm ${
                  state === 'locked' ? 'text-white/30' : 'text-white/80'
                }`}
              >
                {ch.title}
              </span>
              <span className="ml-auto text-xs font-mono text-white/30">{state}</span>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-end mb-2">
        <button
          onClick={() => setViewMode('list')}
          className="text-xs text-[#39d6ff] font-mono hover:underline"
        >
          Switch to List View
        </button>
      </div>
      <canvas
        ref={canvasRef}
        className="w-full rounded-xl border border-white/5"
        style={{ height: Math.max(200, chapters.length * 35) }}
      />
    </div>
  );
}
