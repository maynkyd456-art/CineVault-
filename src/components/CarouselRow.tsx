import { useRef } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import type { MediaTitle, Profile } from '../types';
import { getProgressRatio } from '../utils/catalog';
import { PosterArtwork } from './PosterArtwork';

interface CarouselRowProps {
  id?: string;
  title: string;
  items: MediaTitle[];
  profile: Profile;
  variant?: 'standard' | 'top10' | 'continue';
  onSelect: (item: MediaTitle) => void;
  onPlay: (item: MediaTitle) => void;
}

export function CarouselRow({
  id,
  title,
  items,
  profile,
  variant = 'standard',
  onSelect,
  onPlay,
}: CarouselRowProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  if (items.length === 0) return null;

  const scrollByDir = (dir: -1 | 1) => {
    const node = scrollerRef.current;
    if (!node) return;
    node.scrollBy({ left: dir * Math.max(360, node.clientWidth * 0.78), behavior: 'smooth' });
  };

  return (
    <section id={id} className="relative group/row">
      <div className="flex items-center justify-between mb-3 px-1">
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-white">
          {title}
        </h2>
      </div>

      <div className="relative">
        <button
          type="button"
          onClick={() => scrollByDir(-1)}
          aria-label={`Scroll ${title} left`}
          className="hidden md:flex items-center justify-center absolute left-0 top-0 bottom-4 w-11 z-30 bg-gradient-to-r from-[#141414]/95 to-transparent text-white opacity-0 group-hover/row:opacity-100 focus:opacity-100 transition cursor-pointer"
        >
          <ChevronLeft className="w-7 h-7" />
        </button>

        <div
          ref={scrollerRef}
          className="flex gap-3 sm:gap-4 overflow-x-auto no-scrollbar pb-4 pt-2 px-1 scroll-smooth"
        >
          {items.map((item, idx) => {
            const progress = variant === 'continue' ? getProgressRatio(item, profile) : 0;

            if (variant === 'top10') {
              const rank = item.top10Rank ?? idx + 1;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelect(item)}
                  aria-label={`#${rank} ${item.title}`}
                  className="flex items-end shrink-0 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e50914] rounded-lg pr-2"
                >
                  <span
                    className={`top10-number z-0 leading-none tabular-nums text-right pr-1 ${
                      rank >= 10 ? '-mr-2 min-w-[88px] sm:min-w-[104px]' : '-mr-1.5 min-w-[54px] sm:min-w-[66px]'
                    }`}
                  >
                    {rank}
                  </span>
                  <div className="movie-card relative z-10 w-[134px] sm:w-[154px] md:w-[168px] aspect-[3/4] rounded-lg overflow-hidden bg-[#181818] border border-white/10">
                    <PosterArtwork item={item} variant="portrait" />
                  </div>
                </button>
              );
            }

            return (
              <div
                key={item.id}
                className="movie-card relative shrink-0 w-[230px] sm:w-[260px] md:w-[290px] rounded-lg overflow-hidden bg-[#181818] border border-white/10 text-left group"
              >
                <button
                  type="button"
                  onClick={() => (variant === 'continue' ? onPlay(item) : onSelect(item))}
                  aria-label={`${variant === 'continue' ? 'Resume' : 'Details for'} ${item.title}`}
                  className="block w-full aspect-[16/9] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e50914]"
                >
                  <PosterArtwork item={item} variant="landscape" />
                  {variant === 'continue' && (
                    <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                      <div className="w-11 h-11 rounded-full bg-white/90 text-black flex items-center justify-center shadow-lg">
                        <Play className="w-5 h-5 fill-black ml-0.5" />
                      </div>
                    </div>
                  )}
                </button>
                {variant === 'continue' && progress > 0 && (
                  <div className="h-1 bg-white/20 w-full">
                    <div
                      className="h-full bg-[#e50914]"
                      style={{ width: `${Math.round(progress * 100)}%` }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => scrollByDir(1)}
          aria-label={`Scroll ${title} right`}
          className="hidden md:flex items-center justify-center absolute right-0 top-0 bottom-4 w-11 z-30 bg-gradient-to-l from-[#141414]/95 to-transparent text-white opacity-0 group-hover/row:opacity-100 focus:opacity-100 transition cursor-pointer"
        >
          <ChevronRight className="w-7 h-7" />
        </button>
      </div>
    </section>
  );
}
