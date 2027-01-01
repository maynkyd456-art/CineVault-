import { useEffect, useState } from 'react';

const RIBBON_COLORS = [
  '#e50914',
  '#8f0008',
  '#ff3b45',
  '#b81d24',
  '#f59e0b',
  '#e50914',
  '#7c3aed',
  '#0ea5e9',
  '#e50914',
  '#dc2626',
  '#f97316',
  '#b81d24',
  '#ec4899',
  '#e50914',
  '#991b1b',
  '#ef4444',
  '#f43f5e',
  '#e50914',
];

interface IntroOverlayProps {
  visible: boolean;
  subtitle?: string;
  durationMs?: number;
  onComplete: () => void;
}

export function IntroOverlay({
  visible,
  subtitle = 'ORIGINAL SERIES',
  durationMs = 4200,
  onComplete,
}: IntroOverlayProps) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!visible) {
      setFading(false);
      return;
    }

    setFading(false);
    const fadeTimer = window.setTimeout(() => {
      setFading(true);
    }, Math.max(400, durationMs - 550));

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, durationMs);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [visible, durationMs, onComplete]);

  if (!visible) return null;

  return (
    <div
      className={`filmflix-intro ${fading ? 'intro-done' : ''}`}
      role="presentation"
      aria-label="FILMFLIX Intro"
      data-testid="filmflix-intro"
    >
      <div className="intro-grain" />
      <div className="intro-f-wrap">
        <div className="intro-f-letter">F</div>
      </div>
      <div className="intro-ribbons">
        {RIBBON_COLORS.map((color, idx) => (
          <div
            key={idx}
            className="ribbon-stripe"
            style={{
              background: `linear-gradient(180deg, transparent 0%, ${color} 32%, ${color} 68%, transparent 100%)`,
              animationDelay: `${1.05 + (idx % 5) * 0.04}s`,
            }}
          />
        ))}
      </div>
      <div className="intro-brand-wrap">
        <div className="intro-brand-title">FILMFLIX</div>
        <div className="intro-brand-sub">{subtitle}</div>
      </div>
    </div>
  );
}
