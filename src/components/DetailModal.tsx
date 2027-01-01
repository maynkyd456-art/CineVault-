import { useEffect } from 'react';
import { Check, Heart, Play, Plus, X } from 'lucide-react';
import type { Translations } from '../data/i18n';
import type { Episode, MediaTitle, Profile } from '../types';
import { getProgressRatio, getRelatedTitles } from '../utils/catalog';
import { PosterArtwork } from './PosterArtwork';

interface DetailModalProps {
  item: MediaTitle | null;
  catalog: MediaTitle[];
  profile: Profile;
  t: Translations;
  onClose: () => void;
  onPlay: (item: MediaTitle, episode?: Episode) => void;
  onToggleList: (item: MediaTitle) => void;
  onToggleLike: (item: MediaTitle) => void;
  onSelectTitle: (item: MediaTitle) => void;
}

export function DetailModal({
  item,
  catalog,
  profile,
  t,
  onClose,
  onPlay,
  onToggleList,
  onToggleLike,
  onSelectTitle,
}: DetailModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const inList = profile.myList.includes(item.id);
  const liked = profile.likes.includes(item.id);
  const progress = getProgressRatio(item, profile);
  const related = getRelatedTitles(item, catalog, 6);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-start justify-center overflow-y-auto p-3 sm:p-6 md:p-10"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
    >
      <div className="relative w-full max-w-4xl rounded-2xl overflow-hidden bg-[#181818] border border-white/10 shadow-2xl my-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label={t.close}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Backdrop header */}
        <div className="relative h-64 sm:h-80 md:h-96 overflow-hidden">
          <PosterArtwork item={item} variant="backdrop" showTitle={false} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/40 to-black/25" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#181818]/85 via-[#181818]/25 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
            {item.isOriginal && (
              <div className="flex items-center gap-2 mb-1.5">
                <span className="font-display text-lg text-[#e50914] tracking-widest">FILMFLIX</span>
                <span className="text-[11px] font-semibold tracking-[0.25em] text-neutral-300 uppercase">
                  {t.original}
                </span>
              </div>
            )}
            <h2 id="detail-modal-title" className="font-display text-4xl sm:text-5xl md:text-6xl leading-none text-white mb-4">
              {item.title}
            </h2>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onPlay(item, item.episodes?.[0])}
                className="px-6 py-2.5 rounded-lg bg-white text-black font-bold text-sm flex items-center gap-2 hover:bg-neutral-200 transition cursor-pointer"
              >
                <Play className="w-4 h-4 fill-black" />
                <span>{progress > 0 ? t.resume : t.play}</span>
              </button>
              <button
                type="button"
                onClick={() => onToggleList(item)}
                className="px-4 py-2.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-sm font-medium flex items-center gap-2 transition cursor-pointer"
              >
                {inList ? <Check className="w-4 h-4 text-emerald-400" /> : <Plus className="w-4 h-4" />}
                <span>{inList ? t.addedToList : t.addToList}</span>
              </button>
              <button
                type="button"
                onClick={() => onToggleLike(item)}
                aria-label={liked ? `Unlike ${item.title}` : `Like ${item.title}`}
                className={`p-2.5 rounded-full border transition cursor-pointer ${
                  liked
                    ? 'bg-[#e50914] border-[#e50914] text-white'
                    : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                }`}
              >
                <Heart className={`w-4 h-4 ${liked ? 'fill-white' : ''}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-3">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-neutral-300 tabular-nums">
                <span className="text-emerald-400 font-semibold">{item.matchPercent}% Match</span>
                <span aria-hidden="true" className="text-neutral-600">·</span>
                <span>{item.year}</span>
                <span aria-hidden="true" className="text-neutral-600">·</span>
                <span>{item.maturity}</span>
                <span aria-hidden="true" className="text-neutral-600">·</span>
                <span>{item.durationLabel}</span>
                <span aria-hidden="true" className="text-neutral-600">·</span>
                <span>{item.quality}</span>
              </div>
              <p className="text-sm sm:text-base text-neutral-200 leading-relaxed">
                {item.synopsis}
              </p>
            </div>

            <div className="space-y-2.5 text-xs sm:text-sm">
              <p>
                <span className="text-neutral-400">{t.cast}: </span>
                <span className="text-neutral-200">{item.cast.join(', ')}</span>
              </p>
              <p>
                <span className="text-neutral-400">{t.director}: </span>
                <span className="text-neutral-200">{item.director}</span>
              </p>
              <p>
                <span className="text-neutral-400">{t.genres}: </span>
                <span className="text-neutral-200">{item.genres.join(', ')}</span>
              </p>
            </div>
          </div>

          {item.episodes && item.episodes.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-white">{t.episodes}</h3>
              <div className="divide-y divide-white/10 border-t border-b border-white/10">
                {item.episodes.map((ep) => (
                  <button
                    key={ep.id}
                    type="button"
                    onClick={() => onPlay(item, ep)}
                    className="w-full py-3.5 px-2 text-left hover:bg-white/5 flex items-center gap-4 transition cursor-pointer"
                  >
                    <span className="font-display text-2xl text-neutral-400 w-7 shrink-0 text-center tabular-nums">
                      {ep.number}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-semibold text-sm text-white truncate">{ep.title}</span>
                        <span className="text-xs text-neutral-400 shrink-0 tabular-nums">{ep.durationMin}m</span>
                      </div>
                      <p className="text-xs text-neutral-400 mt-1 line-clamp-2">{ep.synopsis}</p>
                    </div>
                    <Play className="w-4 h-4 text-neutral-300 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {related.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-white">{t.moreLikeThis}</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                {related.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onSelectTitle(rel)}
                    className="group rounded-lg overflow-hidden bg-[#202020] border border-white/10 text-left hover:border-white/30 transition cursor-pointer"
                  >
                    <div className="aspect-[16/9] overflow-hidden">
                      <PosterArtwork item={rel} variant="landscape" />
                    </div>
                    <div className="p-2.5 text-xs text-neutral-300 line-clamp-2">
                      {rel.synopsis}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
