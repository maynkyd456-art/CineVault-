import { useEffect, useRef, useState } from 'react';
import {
  Bell,
  ChevronDown,
  Download,
  Flame,
  HelpCircle,
  ImagePlus,
  LogIn,
  LogOut,
  Search,
  Users,
  X,
  Youtube,
} from 'lucide-react';
import { NOTIFICATIONS } from '../data/catalog';
import type { Translations } from '../data/i18n';
import type { LanguageCode, NotificationItem, Profile, UserAccount, ViewId } from '../types';

interface NavbarProps {
  activeView: ViewId;
  onChangeView: (view: ViewId) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  t: Translations;
  activeProfile: Profile;
  user: UserAccount;
  onOpenYouTube: () => void;
  onOpenSwitcher: () => void;
  onOpenCustomize: () => void;
  onOpenHelp: () => void;
  onAuthAction: () => void;
  onNotificationClick: (item: NotificationItem) => void;
  isInstalled: boolean;
  onInstallApp: () => void;
}

export function Navbar({
  activeView,
  onChangeView,
  searchQuery,
  onSearchChange,
  language,
  onLanguageChange,
  t,
  activeProfile,
  user,
  onOpenYouTube,
  onOpenSwitcher,
  onOpenCustomize,
  onOpenHelp,
  onAuthAction,
  onNotificationClick,
  isInstalled,
  onInstallApp,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(NOTIFICATIONS.length);
  const searchRef = useRef<HTMLInputElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const navItems: Array<{ id: ViewId; label: string; icon?: boolean }> = [
    { id: 'home', label: t.navHome },
    { id: 'tv', label: t.navTV },
    { id: 'movies', label: t.navMovies },
    { id: 'new', label: t.navNew },
    { id: 'mylist', label: t.navMyList },
    { id: 'reels', label: t.navReels, icon: true },
  ];

  const handleToggleSearch = () => {
    const next = !searchOpen;
    setSearchOpen(next);
    if (next) {
      window.setTimeout(() => searchRef.current?.focus(), 20);
    } else if (searchQuery) {
      onSearchChange('');
    }
  };

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled || activeView === 'reels'
          ? 'bg-[#141414]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-black/90 via-black/55 to-transparent'
      }`}
    >
      <div className="max-w-[1600px] mx-auto px-4 md:px-10 h-16 md:h-20 flex items-center justify-between gap-4">
        {/* Left: Logo + Nav Links */}
        <div className="flex items-center gap-6 lg:gap-8 min-w-0">
          <button
            type="button"
            onClick={() => onChangeView('home')}
            className="font-display text-3xl md:text-4xl text-[#e50914] tracking-wider hover:opacity-90 transition whitespace-nowrap shrink-0 cursor-pointer"
          >
            FILMFLIX
          </button>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 text-sm font-medium text-neutral-300">
            {navItems.map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeView(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center gap-1.5 whitespace-nowrap shrink-0 pb-0.5 transition cursor-pointer ${
                    active
                      ? 'text-white font-semibold border-b-2 border-[#e50914]'
                      : 'text-neutral-300 hover:text-white border-b-2 border-transparent'
                  }`}
                >
                  {item.icon && <Flame className="w-4 h-4 text-[#e50914]" />}
                  <span>{item.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={onOpenYouTube}
              className="flex items-center gap-1.5 text-red-400 hover:text-red-300 transition whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Youtube className="w-4 h-4" />
              <span>{t.navYouTube}</span>
            </button>
          </nav>
        </div>

        {/* Right: Search, Language, Notifications, Profile */}
        <div className="flex items-center gap-2 md:gap-3.5 shrink-0">
          {/* Search */}
          <div className="relative flex items-center">
            {searchOpen || searchQuery ? (
              <div className="flex items-center bg-black/85 border border-white/25 rounded-full px-3 py-1.5 gap-2">
                <Search className="w-4 h-4 text-neutral-300 shrink-0" />
                <input
                  ref={searchRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  aria-label="Search titles, genres, and cast"
                  className="w-32 sm:w-48 md:w-56 bg-transparent text-sm text-white placeholder-neutral-400 focus:outline-none"
                />
                <button
                  type="button"
                  aria-label={t.clearSearch}
                  onClick={() => {
                    onSearchChange('');
                    setSearchOpen(false);
                  }}
                  className="text-neutral-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleToggleSearch}
                aria-label="Open search"
                className="p-2 rounded-full hover:bg-white/10 transition cursor-pointer"
              >
                <Search className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Direct Install App Button */}
          {!isInstalled && (
            <button
              type="button"
              onClick={onInstallApp}
              aria-label={t.installApp}
              className="flex items-center gap-1.5 rounded-lg bg-[#e50914] hover:bg-[#c90812] text-white text-xs sm:text-sm font-semibold px-2.5 sm:px-3.5 py-1.5 transition active:scale-95 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">{t.installApp}</span>
            </button>
          )}

          {/* Language Selector */}
          <label className="hidden sm:block">
            <span className="sr-only">Language</span>
            <select
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
              aria-label="Select language"
              className="bg-black/70 border border-white/25 rounded-lg px-2.5 py-1.5 text-xs md:text-sm text-white focus:outline-none focus:border-[#e50914] cursor-pointer"
            >
              <option value="en">EN</option>
              <option value="hi">हिंदी</option>
              <option value="es">ES</option>
              <option value="fr">FR</option>
            </select>
          </label>

          {/* Notifications */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                const next = !notifOpen;
                setNotifOpen(next);
                setMenuOpen(false);
                if (next) setUnreadCount(0);
              }}
              aria-label={t.notifications}
              aria-expanded={notifOpen}
              className="p-2 rounded-full hover:bg-white/10 transition relative cursor-pointer"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#e50914]" />
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-[#181818] border border-white/15 rounded-xl shadow-2xl overflow-hidden z-50">
                <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
                  <span className="font-semibold text-sm">{t.notifications}</span>
                  <span className="text-[11px] text-neutral-400">
                    {NOTIFICATIONS.length} updates
                  </span>
                </div>
                <div className="divide-y divide-white/10 text-xs">
                  {NOTIFICATIONS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setNotifOpen(false);
                        onNotificationClick(item);
                      }}
                      className="w-full p-3.5 text-left hover:bg-white/5 flex gap-3 items-start transition cursor-pointer"
                    >
                      <div
                        className={`w-10 h-10 rounded-lg bg-gradient-to-br ${item.gradient} flex items-center justify-center shrink-0 font-bold text-white`}
                      >
                        {item.code}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-white">{item.title}</p>
                        <p className="text-neutral-400 mt-0.5 leading-relaxed">{item.body}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Profile Menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setMenuOpen((prev) => !prev);
                setNotifOpen(false);
              }}
              aria-label={`Profile menu for ${activeProfile.name}`}
              aria-expanded={menuOpen}
              className="flex items-center gap-1.5 rounded-lg p-1 hover:bg-white/10 transition cursor-pointer"
            >
              <div
                className="w-8 h-8 rounded-md overflow-hidden flex items-center justify-center text-sm font-bold shrink-0 text-white"
                style={{ backgroundColor: activeProfile.color }}
              >
                {activeProfile.avatarImage ? (
                  <img
                    src={activeProfile.avatarImage}
                    alt={activeProfile.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  activeProfile.name.charAt(0).toUpperCase()
                )}
              </div>
              <ChevronDown className="w-4 h-4 hidden sm:block text-neutral-300" />
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-60 bg-[#181818] border border-white/15 rounded-xl shadow-2xl overflow-hidden z-50 text-sm">
                <div className="px-4 py-3 border-b border-white/10">
                  <p className="font-semibold text-white truncate">{activeProfile.name}</p>
                  <p className="text-xs text-neutral-400 truncate">
                    {user.signedIn ? user.email : t.guestMode}
                  </p>
                </div>
                <div className="py-1">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenSwitcher();
                    }}
                    className="w-full px-4 py-2.5 text-left hover:bg-white/10 flex items-center gap-2.5 cursor-pointer"
                  >
                    <Users className="w-4 h-4 text-neutral-400" />
                    <span>{t.switchProfile}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenCustomize();
                    }}
                    className="w-full px-4 py-2.5 text-left hover:bg-white/10 flex items-center gap-2.5 cursor-pointer"
                  >
                    <ImagePlus className="w-4 h-4 text-neutral-400" />
                    <span>{t.customizeProfile}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenYouTube();
                    }}
                    className="w-full px-4 py-2.5 text-left hover:bg-white/10 flex items-center gap-2.5 cursor-pointer"
                  >
                    <Youtube className="w-4 h-4 text-red-400" />
                    <span>{t.ytTitle}</span>
                  </button>
                  {!isInstalled && (
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onInstallApp();
                      }}
                      className="w-full px-4 py-2.5 text-left hover:bg-white/10 flex items-center gap-2.5 cursor-pointer"
                    >
                      <Download className="w-4 h-4 text-[#e50914]" />
                      <span>{t.installApp}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenHelp();
                    }}
                    className="w-full px-4 py-2.5 text-left hover:bg-white/10 flex items-center gap-2.5 cursor-pointer"
                  >
                    <HelpCircle className="w-4 h-4 text-neutral-400" />
                    <span>{t.helpCenter}</span>
                  </button>
                </div>
                <div className="border-t border-white/10 py-1">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onAuthAction();
                    }}
                    className="w-full px-4 py-2.5 text-left hover:bg-white/10 flex items-center gap-2.5 text-[#e50914] font-semibold cursor-pointer"
                  >
                    {user.signedIn ? <LogOut className="w-4 h-4" /> : <LogIn className="w-4 h-4" />}
                    <span>{user.signedIn ? t.signOut : t.signIn}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
