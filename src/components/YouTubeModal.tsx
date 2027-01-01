import { useEffect, useState, type FormEvent } from 'react';
import { Clock, Play, X, Youtube } from 'lucide-react';
import { YOUTUBE_PRESETS } from '../data/catalog';
import type { Translations } from '../data/i18n';
import type { RecentYouTubeItem } from '../types';
import { validateYouTubeInput } from '../utils/youtube';

interface YouTubeModalProps {
  open: boolean;
  recent: RecentYouTubeItem[];
  t: Translations;
  onClose: () => void;
  onPlayVideo: (video: { videoId: string; url: string; label: string }) => void;
}

export function YouTubeModal({ open, recent, t, onClose, onPlayVideo }: YouTubeModalProps) {
  const [urlInput, setUrlInput] = useState('');
  const [labelInput, setLabelInput] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    setError('');
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = validateYouTubeInput(urlInput);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setError('');
    onPlayVideo({
      videoId: res.videoId,
      url: res.normalizedUrl,
      label: labelInput.trim() || `YouTube Video (${res.videoId})`,
    });
    setUrlInput('');
    setLabelInput('');
  };

  const launchPreset = (url: string, label: string) => {
    const res = validateYouTubeInput(url);
    if (res.ok) {
      setError('');
      onPlayVideo({ videoId: res.videoId, url: res.normalizedUrl, label });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="yt-modal-title"
    >
      <div className="w-full max-w-xl rounded-2xl bg-[#181818] border border-white/15 shadow-2xl overflow-hidden">
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Youtube className="w-6 h-6 text-[#e50914]" />
            <h2 id="yt-modal-title" className="text-xl font-bold text-white">
              {t.ytTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="p-2 rounded-full hover:bg-white/10 text-neutral-300 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <p className="text-sm text-neutral-300 leading-relaxed">{t.ytSubtitle}</p>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="yt-url-input" className="block text-xs font-semibold text-neutral-300 uppercase tracking-wider">
                {t.ytInputLabel}
              </label>
              <input
                id="yt-url-input"
                type="url"
                value={urlInput}
                onChange={(e) => {
                  setUrlInput(e.target.value);
                  if (error) setError('');
                }}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full rounded-lg bg-black/70 border border-white/20 px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#e50914]"
              />
              {error && (
                <p role="alert" className="text-xs text-red-400 font-medium">
                  {error}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="yt-label-input" className="block text-xs font-semibold text-neutral-300 uppercase tracking-wider">
                {t.ytLabelOptional}
              </label>
              <input
                id="yt-label-input"
                type="text"
                value={labelInput}
                onChange={(e) => setLabelInput(e.target.value)}
                placeholder="Friday night trailer"
                className="w-full rounded-lg bg-black/70 border border-white/20 px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#e50914]"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-sm font-medium text-white cursor-pointer"
              >
                {t.cancel}
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-[#e50914] hover:bg-[#c90812] text-sm font-bold text-white flex items-center gap-2 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>{t.ytPlayWithIntro}</span>
              </button>
            </div>
          </form>

          <div className="space-y-2.5 pt-2 border-t border-white/10">
            <h3 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">
              {t.ytPresetsTitle}
            </h3>
            <div className="grid grid-cols-1 gap-2">
              {YOUTUBE_PRESETS.map((preset) => (
                <button
                  key={preset.url}
                  type="button"
                  onClick={() => launchPreset(preset.url, preset.label)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-between text-left text-sm text-neutral-200 transition cursor-pointer"
                >
                  <span className="truncate">{preset.label}</span>
                  <Play className="w-4 h-4 text-[#e50914] shrink-0 ml-2" />
                </button>
              ))}
            </div>
          </div>

          {recent.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-white/10">
              <h3 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>{t.ytRecentTitle}</span>
              </h3>
              <div className="space-y-1.5 max-h-36 overflow-y-auto no-scrollbar">
                {recent.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onPlayVideo({ videoId: item.videoId, url: item.url, label: item.label })}
                    className="w-full px-3 py-2 rounded-lg hover:bg-white/10 flex items-center justify-between text-left text-xs text-neutral-300 transition cursor-pointer"
                  >
                    <span className="truncate font-medium text-white">{item.label}</span>
                    <span className="text-neutral-500 ml-3 shrink-0">{item.playedAt}</span>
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
