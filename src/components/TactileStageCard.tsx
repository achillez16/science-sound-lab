import React, { useCallback, useRef, useState } from 'react';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

interface FloatingNote {
  id: number;
  x: number;
  y: number;
  symbol: string;
}

const NOTE_SYMBOLS = ['♪', '♫', '★', '♩'];

interface TactileStageCardProps {
  onTrigger: () => void;
  accentColor: string;
  className?: string;
  children: React.ReactNode;
  ariaLabel: string;
  animationClass?: string;
}

export const TactileStageCard: React.FC<TactileStageCardProps> = ({
  onTrigger,
  accentColor,
  className = '',
  children,
  ariaLabel,
  animationClass = 'animate-pop-bounce',
}) => {
  const [bouncing, setBouncing] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [notes, setNotes] = useState<FloatingNote[]>([]);
  const idCounter = useRef(0);
  const timerRef = useRef<number | null>(null);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      e.preventDefault();
      onTrigger();

      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX ? e.clientX - rect.left : rect.width / 2;
      const y = e.clientY ? e.clientY - rect.top : rect.height / 2;

      const id = ++idCounter.current;
      const symbol = NOTE_SYMBOLS[id % NOTE_SYMBOLS.length];

      setBouncing(false);
      requestAnimationFrame(() => setBouncing(true));
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setBouncing(false), 360);

      setRipples((prev) => [...prev.slice(-3), { id, x, y }]);
      setNotes((prev) => [...prev.slice(-4), { id, x, y, symbol }]);

      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
        setNotes((prev) => prev.filter((n) => n.id !== id));
      }, 780);
    },
    [onTrigger]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLButtonElement>) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onTrigger();
        setBouncing(false);
        requestAnimationFrame(() => setBouncing(true));
      }
    },
    [onTrigger]
  );

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onPointerDown={handlePointerDown}
      onKeyDown={handleKeyDown}
      className={`relative overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400/60 transition-shadow ${
        bouncing ? animationClass : ''
      } ${className}`}
    >
      {children}

      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full animate-ripple-expand"
          style={{
            left: r.x,
            top: r.y,
            width: 88,
            height: 88,
            border: `4px solid ${accentColor}`,
            backgroundColor: `${accentColor}18`,
          }}
        />
      ))}

      {notes.map((n) => (
        <span
          key={n.id}
          aria-hidden="true"
          className="pointer-events-none absolute font-display text-2xl font-extrabold animate-note-float select-none"
          style={{
            left: n.x,
            top: Math.max(24, n.y - 12),
            color: accentColor,
          }}
        >
          {n.symbol}
        </span>
      ))}
    </button>
  );
};
