import { useState } from 'react';
import { Check, Heart, Play, Plus, Share2, Volume2, VolumeX } from 'lucide-react';
import type { Translations } from '../data/i18n';
import type { MediaTitle, Profile } from '../types';
import { formatCompactCount } from '../utils/catalog';
import { PosterArtwork } from './PosterArtwork';

interface ReelsViewProps {
  items: MediaTitle[];
  profile: Profile;
  t: Translations;
  onPlay: (item: MediaTitle) => void;
  onToggleList: (item: MediaTitle) => void;
  onToggleLike: (item: MediaTitle) => void;
}

export function ReelsView({
  items,
  profile,
  t,
  onPlay,
  onToggleList,
  onToggleLike,
}: ReelsViewProps) {
  const [muted, setMuted] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleShare = (item: MediaTitle) => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#title=${item.id}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(shareUrl).catch(() => undefined);
    }
    setCopiedId(item.id);
    window.setTimeout(() => setCopiedId((prev) => (prev === item.id ? null : prev)), 1800);
  };

  return (
    <section
      aria-label="Reels feed"
      className="fixed inset-0 z-30 bg-black pt-16 md:pt-20 pb-16 lg:pb-0"
    >
      <div className="h-full w-full overflow-y-auto no-scrollbar reels-snap">
        {items.map((item) => {
          const liked = profile.likes.includes(item.id);
          const inList = profile.myList.includes(item.id);
          const likeCount = item.reelLikes + (liked ? 1 : 0);

          return (
            <article
              key={item.id}
              className="reel-item relative h-full w-full flex items-center justify-center overflow-hidden bg-black"
            >
              <div className="relative h-full w-full max-w-[520px] md:my-0 overflow-hidden bg-[#0e0e0e] md:border-x md:border-white/10">
                <PosterArtwork
                  item={item}
                  variant="portrait"
                  showTitle={false}
                  className="animate-slow-zoom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-black/45" />

                {/* Top sound control */}
                <div className="absolute top-4 right-4 z-10">
                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    aria-label={muted ? t.unmute : t.mute}
                    className="w-10 h-10 rounded-full bg-black/55 backdrop-blur-md border border-white/15 flex items-center justify-center text-white hover:bg-black/80 transition cursor-pointer"
                  >
                    {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                  </button>
                </div>

                {/* Right action rail */}
                <div className="absolute right-3.5 bottom-24 z-10 flex flex-col items-center gap-5">
                  <button
                    type="button"
                    onClick={() => onToggleLike(item)}
                    aria-label={liked ? `Unlike ${item.title}` : `Like ${item.title}`}
                    className="flex flex-col items-center gap-1 text-xs font-medium text-white cursor-pointer"
                  >
                    <span
                      className={`w-11 h-11 rounded-full backdrop-blur-md flex items-center justify-center border transition ${
                        liked
                          ? 'bg-[#e50914] border-[#e50914] text-white'
                          : 'bg-black/55 border-white/15 hover:bg-white/15'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${liked ? 'fill-white' : ''}`} />
                    </span>
                    <span className="tabular-nums">{formatCompactCount(likeCount)}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleList(item)}
                    aria-label={inList ? `Remove ${item.title} from My List` : `Add ${item.title} to My List`}
                    className="flex flex-col items-center gap-1 text-xs font-medium text-white cursor-pointer"
                  >
                    <span className="w-11 h-11 rounded-full bg-black/55 backdrop-blur-md border border-white/15 flex items-center justify-center hover:bg-white/15 transition">
                      {inList ? <Check className="w-5 h-5 text-emerald-400" /> : <Plus className="w-5 h-5" />}
                    </span>
                    <span>{t.myList}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleShare(item)}
                    aria-label={`Share ${item.title}`}
                    className="flex flex-col items-center gap-1 text-xs font-medium text-white cursor-pointer"
                  >
                    <span className="w-11 h-11 rounded-full bg-black/55 backdrop-blur-md border border-white/15 flex items-center justify-center hover:bg-white/15 transition">
                      {copiedId === item.id ? <Check className="w-5 h-5 text-emerald-400" /> : <Share2 className="w-5 h-5" />}
                    </span>
                    <span>{copiedId === item.id ? t.copied : t.share}</span>
                  </button>
                </div>

                {/* Bottom info */}
                <div className="absolute inset-x-0 bottom-0 p-5 pr-20 z-10">
                  <div className="text-[11px] font-semibold tracking-[0.22em] text-[#e50914] uppercase mb-1">
                    FILMFLIX {item.kind === 'tv' ? 'Series' : 'Film'}
                  </div>
                  <h2 className="font-display text-4xl leading-none text-white mb-2">
                    {item.title}
                  </h2>
                  <p className="text-sm text-neutral-200 leading-relaxed mb-3 line-clamp-2">
                    {item.reelCaption}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-neutral-300 mb-4 tabular-nums">
                    <span>{item.matchPercent}% Match</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.genres[0]}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onPlay(item)}
                    className="px-5 py-2.5 rounded-lg bg-white text-black text-sm font-bold flex items-center gap-2 hover:bg-neutral-200 transition active:scale-95 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-black" />
                    <span>{t.watchFullTitle}</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
