import { useEffect, useRef, useState } from 'react';
import {
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  SkipForward,
  Subtitles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { Translations } from '../data/i18n';
import type { Episode, MediaTitle } from '../types';
import { formatPlaybackTime } from '../utils/catalog';
import { buildYouTubeEmbedUrl } from '../utils/youtube';
import { PosterArtwork } from './PosterArtwork';

export type ActivePlayback =
  | { mode: 'catalog'; item: MediaTitle; episode?: Episode; startSeconds: number }
  | { mode: 'youtube'; videoId: string; title: string; url: string };

interface VideoPlayerModalProps {
  playback: ActivePlayback | null;
  t: Translations;
  onClose: () => void;
  onProgress: (titleId: string, seconds: number) => void;
  onNextEpisode?: (item: MediaTitle, nextEp: Episode) => void;
}

export function VideoPlayerModal({
  playback,
  t,
  onClose,
  onProgress,
  onNextEpisode,
}: VideoPlayerModalProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [subtitles, setSubtitles] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (!playback) return;
    setIsPlaying(true);
    setCurrentTime(playback.mode === 'catalog' ? playback.startSeconds : 0);
  }, [playback]);

  useEffect(() => {
    if (!playback || playback.mode !== 'catalog' || !isPlaying) return;
    const total = playback.episode ? playback.episode.durationMin * 60 : playback.item.durationSeconds;
    const timer = window.setInterval(() => {
      setCurrentTime((prev) => {
        const next = Math.min(total, prev + speed);
        if (Math.floor(next) % 5 === 0) {
          onProgress(playback.item.id, Math.floor(next));
        }
        if (next >= total) {
          setIsPlaying(false);
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [playback, isPlaying, speed, onProgress]);

  useEffect(() => {
    if (!playback) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (playback.mode === 'catalog') {
          onProgress(playback.item.id, Math.floor(currentTime));
        }
        onClose();
      } else if (playback.mode === 'catalog') {
        if (e.key === ' ') {
          e.preventDefault();
          setIsPlaying((p) => !p);
        } else if (e.key === 'm' || e.key === 'M') {
          setMuted((m) => !m);
        } else if (e.key === 'ArrowRight') {
          setCurrentTime((c) => c + 10);
        } else if (e.key === 'ArrowLeft') {
          setCurrentTime((c) => Math.max(0, c - 10));
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [playback, currentTime, onClose, onProgress]);

  if (!playback) return null;

  const toggleFullscreen = () => {
    if (!document.fullscreenElement && containerRef.current) {
      containerRef.current.requestFullscreen?.().then(() => setIsFullscreen(true)).catch(() => undefined);
    } else if (document.fullscreenElement) {
      document.exitFullscreen?.().then(() => setIsFullscreen(false)).catch(() => undefined);
    }
  };

  const handleClose = () => {
    if (playback.mode === 'catalog') {
      onProgress(playback.item.id, Math.floor(currentTime));
    }
    onClose();
  };

  if (playback.mode === 'youtube') {
    return (
      <div
        ref={containerRef}
        className="fixed inset-0 z-[70] bg-black flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-label={`Playing ${playback.title}`}
      >
        <div className="h-14 px-4 md:px-6 flex items-center justify-between bg-gradient-to-b from-black/90 to-black/50 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-display text-2xl text-[#e50914] tracking-wider shrink-0">FILMFLIX</span>
            <span className="text-sm text-neutral-200 truncate">{playback.title}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label="Toggle fullscreen"
              className="p-2 rounded-full hover:bg-white/10 text-white cursor-pointer"
            >
              {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
            </button>
            <button
              type="button"
              onClick={handleClose}
              aria-label={t.close}
              className="p-2 rounded-full hover:bg-white/10 text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 w-full bg-black">
          <iframe
            src={buildYouTubeEmbedUrl(playback.videoId, { autoplay: true })}
            title={playback.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
            className="w-full h-full border-0"
          />
        </div>
      </div>
    );
  }

  const totalSeconds = playback.episode ? playback.episode.durationMin * 60 : playback.item.durationSeconds;
  const nextEpisode =
    playback.episode && playback.item.episodes
      ? playback.item.episodes.find((ep) => ep.number === playback.episode!.number + 1)
      : undefined;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[70] bg-black flex flex-col overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label={`Playing ${playback.item.title}`}
    >
      {/* Visual stream surface */}
      <div className="relative flex-1 overflow-hidden">
        <PosterArtwork
          item={playback.item}
          variant="backdrop"
          showTitle={false}
          className={isPlaying ? 'animate-slow-zoom' : ''}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/25 to-black/70" />

        {/* Top bar */}
        <div className="absolute top-0 inset-x-0 p-4 md:p-6 flex items-center justify-between gap-4 z-10">
          <div className="min-w-0">
            <div className="text-[11px] uppercase tracking-[0.25em] text-[#e50914] font-semibold">
              FILMFLIX {playback.item.quality}
            </div>
            <h2 className="font-display text-2xl sm:text-4xl text-white truncate">
              {playback.item.title}
              {playback.episode ? ` — E${playback.episode.number}: ${playback.episode.title}` : ''}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label={t.close}
            className="w-10 h-10 rounded-full bg-black/65 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Center play/pause affordance */}
        <button
          type="button"
          onClick={() => setIsPlaying((p) => !p)}
          aria-label={isPlaying ? t.pause : t.play}
          className="absolute inset-0 w-full h-full flex items-center justify-center cursor-pointer"
        >
          {!isPlaying && (
            <div className="w-20 h-20 rounded-full bg-black/70 border border-white/25 flex items-center justify-center text-white shadow-2xl">
              <Play className="w-9 h-9 fill-white ml-1" />
            </div>
          )}
        </button>

        {/* Subtitles preview */}
        {subtitles && (
          <div className="pointer-events-none absolute bottom-24 sm:bottom-28 inset-x-0 flex justify-center px-6">
            <p className="bg-black/70 text-white text-sm sm:text-base px-4 py-1.5 rounded-md max-w-2xl text-center">
              {playback.episode?.synopsis ?? playback.item.reelCaption}
            </p>
          </div>
        )}

        {/* Bottom controls */}
        <div className="absolute bottom-0 inset-x-0 p-4 md:p-6 space-y-3 z-10">
          <div className="flex items-center gap-3">
            <span className="text-xs text-neutral-300 tabular-nums w-12 text-right">
              {formatPlaybackTime(currentTime)}
            </span>
            <input
              type="range"
              min={0}
              max={totalSeconds}
              value={Math.min(totalSeconds, currentTime)}
              onChange={(e) => setCurrentTime(Number(e.target.value))}
              aria-label="Seek timeline"
              className="ff-range flex-1 cursor-pointer"
            />
            <span className="text-xs text-neutral-300 tabular-nums w-12">
              {formatPlaybackTime(totalSeconds)}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? t.pause : t.play}
                className="p-2 rounded-full hover:bg-white/15 text-white cursor-pointer"
              >
                {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 fill-white" />}
              </button>
              <button
                type="button"
                onClick={() => setCurrentTime((c) => Math.max(0, c - 10))}
                aria-label="Back 10 seconds"
                className="p-2 rounded-full hover:bg-white/15 text-white cursor-pointer"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setCurrentTime((c) => Math.min(totalSeconds, c + 10))}
                aria-label="Forward 10 seconds"
                className="p-2 rounded-full hover:bg-white/15 text-white cursor-pointer"
              >
                <RotateCw className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? t.unmute : t.mute}
                className="p-2 rounded-full hover:bg-white/15 text-white cursor-pointer"
              >
                {muted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={muted ? 0 : volume}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setVolume(val);
                  if (val > 0) setMuted(false);
                }}
                aria-label="Volume"
                className="ff-range hidden sm:block w-24 cursor-pointer"
              />
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              {nextEpisode && onNextEpisode && (
                <button
                  type="button"
                  onClick={() => onNextEpisode(playback.item, nextEpisode)}
                  className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                >
                  <SkipForward className="w-4 h-4" />
                  <span>{t.nextEpisode}</span>
                </button>
              )}

              <select
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                aria-label="Playback speed"
                className="bg-black/70 border border-white/20 rounded-md px-2 py-1 text-xs text-white cursor-pointer"
              >
                <option value={0.75}>0.75x</option>
                <option value={1}>1x</option>
                <option value={1.25}>1.25x</option>
                <option value={1.5}>1.5x</option>
                <option value={2}>2x</option>
              </select>

              <button
                type="button"
                onClick={() => setSubtitles((s) => !s)}
                aria-label={t.subtitles}
                aria-pressed={subtitles}
                className={`p-2 rounded-full transition cursor-pointer ${
                  subtitles ? 'bg-white/20 text-white' : 'hover:bg-white/15 text-neutral-400'
                }`}
              >
                <Subtitles className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label="Toggle fullscreen"
                className="p-2 rounded-full hover:bg-white/15 text-white cursor-pointer"
              >
                {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
