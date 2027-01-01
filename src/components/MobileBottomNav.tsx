import { Bookmark, Flame, Home, Sparkles, Youtube } from 'lucide-react';
import type { Translations } from '../data/i18n';
import type { ViewId } from '../types';

interface MobileBottomNavProps {
  activeView: ViewId;
  t: Translations;
  onChangeView: (view: ViewId) => void;
  onOpenYouTube: () => void;
}

export function MobileBottomNav({
  activeView,
  t,
  onChangeView,
  onOpenYouTube,
}: MobileBottomNavProps) {
  const itemClass = (view: ViewId) =>
    `flex flex-col items-center justify-center gap-1 text-[10px] font-medium min-w-[56px] h-full cursor-pointer transition ${
      activeView === view ? 'text-white' : 'text-neutral-400 hover:text-neutral-200'
    }`;

  return (
    <nav
      aria-label="Mobile navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#121212]/95 backdrop-blur-lg border-t border-white/10 flex items-center justify-around h-16 px-2"
    >
      <button type="button" onClick={() => onChangeView('home')} className={itemClass('home')}>
        <Home className="w-5 h-5" />
        <span>{t.navHome}</span>
      </button>
      <button type="button" onClick={() => onChangeView('new')} className={itemClass('new')}>
        <Sparkles className="w-5 h-5" />
        <span>New</span>
      </button>
      <button type="button" onClick={() => onChangeView('reels')} className={itemClass('reels')}>
        <Flame className={`w-5 h-5 ${activeView === 'reels' ? 'text-[#e50914]' : ''}`} />
        <span>{t.navReels}</span>
      </button>
      <button
        type="button"
        onClick={onOpenYouTube}
        className="flex flex-col items-center justify-center gap-1 text-[10px] font-medium min-w-[56px] h-full text-red-400 hover:text-red-300 cursor-pointer"
      >
        <Youtube className="w-5 h-5" />
        <span>{t.youtubeShort}</span>
      </button>
      <button type="button" onClick={() => onChangeView('mylist')} className={itemClass('mylist')}>
        <Bookmark className="w-5 h-5" />
        <span>{t.navMyList}</span>
      </button>
    </nav>
  );
}
