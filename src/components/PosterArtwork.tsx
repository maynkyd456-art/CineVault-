import { useState } from 'react';
import type { MediaTitle } from '../types';

interface PosterArtworkProps {
  item: MediaTitle;
  variant?: 'portrait' | 'landscape' | 'backdrop';
  className?: string;
  showTitle?: boolean;
}

function MotifSvg({ motif, accent }: { motif: MediaTitle['art']['motif']; accent: string }) {
  switch (motif) {
    case 'horizon':
      return (
        <svg viewBox="0 0 300 400" className="absolute inset-0 w-full h-full opacity-55" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
          <circle cx="150" cy="185" r="95" fill="none" stroke={accent} strokeWidth="1.5" strokeOpacity="0.6" />
          <circle cx="150" cy="185" r="62" fill={accent} fillOpacity="0.16" />
          <line x1="0" y1="245" x2="300" y2="245" stroke={accent} strokeWidth="1" strokeOpacity="0.55" />
          <path d="M0 295 Q80 250 150 280 T300 260 L300 400 L0 400 Z" fill="rgba(0,0,0,0.45)" />
        </svg>
      );
    case 'ocean':
      return (
        <svg viewBox="0 0 300 400" className="absolute inset-0 w-full h-full opacity-55" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
          <circle cx="150" cy="130" r="56" fill={accent} fillOpacity="0.18" />
          <path d="M0 220 Q75 190 150 220 T300 220 L300 400 L0 400 Z" fill={accent} fillOpacity="0.18" />
          <path d="M0 265 Q95 235 180 265 T300 250 L300 400 L0 400 Z" fill="rgba(0,0,0,0.42)" />
          <path d="M0 315 Q110 290 200 315 T300 305 L300 400 L0 400 Z" fill="rgba(0,0,0,0.6)" />
        </svg>
      );
    case 'signal':
    case 'pulse':
      return (
        <svg viewBox="0 0 300 400" className="absolute inset-0 w-full h-full opacity-55" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
          <line x1="28" y1="0" x2="28" y2="400" stroke={accent} strokeWidth="0.8" strokeOpacity="0.25" />
          <line x1="272" y1="0" x2="272" y2="400" stroke={accent} strokeWidth="0.8" strokeOpacity="0.25" />
          <polyline
            points="0,205 60,205 88,145 120,255 152,115 182,235 212,175 235,205 300,205"
            fill="none"
            stroke={accent}
            strokeWidth="2.5"
            strokeOpacity="0.72"
          />
          <circle cx="152" cy="115" r="32" fill={accent} fillOpacity="0.14" />
        </svg>
      );
    case 'crown':
      return (
        <svg viewBox="0 0 300 400" className="absolute inset-0 w-full h-full opacity-55" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
          <path d="M70 400 L70 190 A80 95 0 0 1 230 190 L230 400" fill="none" stroke={accent} strokeWidth="1.8" strokeOpacity="0.55" />
          <path d="M100 400 L100 205 A50 65 0 0 1 200 205 L200 400" fill={accent} fillOpacity="0.12" />
          <circle cx="150" cy="112" r="18" fill={accent} fillOpacity="0.32" />
        </svg>
      );
    case 'vault':
      return (
        <svg viewBox="0 0 300 400" className="absolute inset-0 w-full h-full opacity-55" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
          <rect x="44" y="54" width="212" height="292" fill="none" stroke={accent} strokeWidth="1" strokeOpacity="0.35" />
          <rect x="86" y="96" width="128" height="208" fill="none" stroke={accent} strokeWidth="1.2" strokeOpacity="0.5" />
          <line x1="150" y1="0" x2="150" y2="400" stroke={accent} strokeWidth="0.9" strokeOpacity="0.32" />
        </svg>
      );
    case 'prism':
      return (
        <svg viewBox="0 0 300 400" className="absolute inset-0 w-full h-full opacity-55" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
          <polygon points="150,70 255,270 45,270" fill="none" stroke={accent} strokeWidth="1.8" strokeOpacity="0.6" />
          <polygon points="150,115 220,250 80,250" fill={accent} fillOpacity="0.14" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 300 400" className="absolute inset-0 w-full h-full opacity-50" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
          <polygon points="0,0 190,0 60,400 0,400" fill={accent} fillOpacity="0.12" />
          <line x1="190" y1="0" x2="60" y2="400" stroke={accent} strokeWidth="1.2" strokeOpacity="0.4" />
        </svg>
      );
  }
}

export function PosterArtwork({
  item,
  variant = 'landscape',
  className = '',
  showTitle = true,
}: PosterArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const src = variant === 'backdrop' ? item.backdrop || item.image : item.image || item.backdrop;
  const hasValidImage = Boolean(src) && !imgFailed;

  const gradientStyle = {
    background: `radial-gradient(circle at 70% 25%, ${item.art.palette[1]} 0%, ${item.art.palette[0]} 55%, ${item.art.palette[2]} 100%)`,
  };

  return (
    <div className={`relative w-full h-full overflow-hidden select-none ${className}`} style={gradientStyle}>
      {hasValidImage ? (
        <img
          src={src}
          alt={item.title}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-center"
        />
      ) : (
        <>
          <MotifSvg motif={item.art.motif} accent={item.art.accent} />
          <div className="film-grain absolute inset-0 opacity-45" />
        </>
      )}

      {showTitle && variant !== 'backdrop' && (
        <div
          className={`absolute inset-x-0 bottom-0 p-3 md:p-4 bg-gradient-to-t ${
            hasValidImage ? 'from-black via-black/72 to-transparent pt-20' : 'from-black/90 via-black/45 to-transparent pt-16'
          }`}
        >
          {item.isOriginal && (
            <div className="text-[10px] font-bold tracking-[0.22em] text-[#ff3b45] uppercase mb-0.5 drop-shadow">
              FILMFLIX Original
            </div>
          )}
          <div
            className={`font-display leading-[0.95] text-white tracking-wide drop-shadow ${
              variant === 'portrait' ? 'text-2xl sm:text-[26px]' : 'text-xl sm:text-2xl'
            }`}
          >
            {item.title}
          </div>
          {!hasValidImage && (
            <div className="mt-1 text-[11px] text-neutral-300 truncate">
              {item.genres[0]} · {item.year}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
