import { useState, useEffect } from 'react';

interface TerminalTextProps {
  text: string;
  speed?: number;
  onComplete?: () => void;
}

export default function TerminalText({
  text,
  speed = 30,
  onComplete,
}: TerminalTextProps) {
  const [displayed, setDisplayed] = useState('');
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    setDisplayed('');
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(timer);
        onComplete?.();
      }
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed]);

  useEffect(() => {
    const blink = setInterval(() => {
      setShowCursor((c) => !c);
    }, 530);
    return () => clearInterval(blink);
  }, []);

  const done = displayed.length >= text.length;

  return (
    <span className="font-mono">
      {displayed}
      <span
        className="inline-block w-[2px] h-[1em] ml-0.5 align-middle"
        style={{
          backgroundColor: showCursor || !done ? '#00ff9c' : 'transparent',
          boxShadow: '0 0 6px #00ff9c',
        }}
      />
    </span>
  );
}
