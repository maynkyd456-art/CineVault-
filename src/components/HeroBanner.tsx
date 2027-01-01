import { Check, Info, Play, Plus, Youtube } from 'lucide-react';
import type { Translations } from '../data/i18n';
import type { MediaTitle } from '../types';
import { PosterArtwork } from './PosterArtwork';

interface HeroBannerProps {
  featuredItems: MediaTitle[];
  activeIndex: number;
  onSelectIndex: (idx: number) => void;
  inMyList: boolean;
  hasProgress: boolean;
  t: Translations;
  onPlay: (item: MediaTitle) => void;
  onMoreInfo: (item: MediaTitle) => void;
  onToggleList: (item: MediaTitle) => void;
  onOpenYouTube: () => void;
}

export function HeroBanner({
  featuredItems,
  activeIndex,
  onSelectIndex,
  inMyList,
  hasProgress,
  t,
  onPlay,
  onMoreInfo,
  onToggleList,
  onOpenYouTube,
}: HeroBannerProps) {
  const item = featuredItems[activeIndex] ?? featuredItems[0];
  if (!item) return null;

  return (
    <section
      aria-label="Featured title"
      className="relative w-full h-[74vh] md:h-[84vh] min-h-[520px] max-h-[820px] flex items-end overflow-hidden"
    >
      <div className="absolute inset-0 transition-opacity duration-700">
        <PosterArtwork item={item} variant="backdrop" showTitle={false} className="scale-[1.02]" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/45 to-black/50" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#141414]/95 via-[#141414]/50 to-transparent" />

      <div className="relative z-10 max-w-[1600px] w-full mx-auto px-4 md:px-10 pb-14 md:pb-24">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-3">
            <span className="font-display text-xl text-[#e50914] tracking-widest">FILMFLIX</span>
            <span className="text-xs font-semibold tracking-[0.25em] text-neutral-300 uppercase">
              {t.original}
            </span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-8xl leading-[0.94] tracking-wide mb-3 [text-wrap:balance]">
            {item.title}
          </h1>

          {/* Unboxed typographic metadata */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-neutral-200 mb-4 tabular-nums">
            <span className="text-emerald-400 font-semibold">{item.matchPercent}% Match</span>
            <span aria-hidden="true" className="text-neutral-500">·</span>
            <span>{item.year}</span>
            <span aria-hidden="true" className="text-neutral-500">·</span>
            <span>{item.maturity}</span>
            <span aria-hidden="true" className="text-neutral-500">·</span>
            <span>{item.durationLabel}</span>
            <span aria-hidden="true" className="text-neutral-500">·</span>
            <span className="text-neutral-300">{item.quality}</span>
          </div>

          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed mb-6 line-clamp-3 max-w-xl">
            {item.synopsis}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onPlay(item)}
            className="px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg bg-white text-black font-bold text-sm sm:text-base flex items-center gap-2 hover:bg-neutral-200 transition active:scale-95 whitespace-nowrap cursor-pointer"
          >
            <Play className="w-5 h-5 fill-black" />
            <span>{hasProgress ? t.resume : t.play}</span>
          </button>

          <button
            type="button"
            onClick={() => onMoreInfo(item)}
            className="px-5 sm:px-7 py-2.5 sm:py-3 rounded-lg bg-white/20 backdrop-blur-md text-white font-semibold text-sm sm:text-base flex items-center gap-2 hover:bg-white/30 transition active:scale-95 whitespace-nowrap cursor-pointer"
          >
            <Info className="w-5 h-5" />
            <span>{t.moreInfo}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleList(item)}
            aria-label={inMyList ? `Remove ${item.title} from My List` : `Add ${item.title} to My List`}
            className="px-4 py-2.5 sm:py-3 rounded-lg bg-black/55 border border-white/20 text-white font-medium text-sm flex items-center gap-2 hover:bg-white/15 transition whitespace-nowrap cursor-pointer"
          >
            {inMyList ? <Check className="w-4 h-4 text-emerald-400" /> : <Plus className="w-4 h-4" />}
            <span>{inMyList ? t.addedToList : t.myList}</span>
          </button>

          <button
            type="button"
            onClick={onOpenYouTube}
            className="px-5 py-2.5 sm:py-3 rounded-lg bg-[#e50914]/90 text-white font-semibold text-sm sm:text-base flex items-center gap-2 hover:bg-[#e50914] transition active:scale-95 whitespace-nowrap cursor-pointer"
          >
            <Youtube className="w-5 h-5" />
            <span className="hidden sm:inline">{t.playYouTubeLink}</span>
            <span className="sm:hidden">{t.youtubeShort}</span>
          </button>
        </div>

        {featuredItems.length > 1 && (
          <div className="flex items-center gap-2 mt-6">
            {featuredItems.map((entry, idx) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => onSelectIndex(idx)}
                aria-label={`Feature ${entry.title}`}
                className={`h-1 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex ? 'w-10 bg-[#e50914]' : 'w-5 bg-white/35 hover:bg-white/60'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
