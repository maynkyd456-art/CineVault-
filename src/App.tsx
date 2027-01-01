import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Play, SearchX } from 'lucide-react';
import { CarouselRow } from './components/CarouselRow';
import { DetailModal } from './components/DetailModal';
import { HeroBanner } from './components/HeroBanner';
import { InstallAppModal } from './components/InstallAppModal';
import { IntroOverlay } from './components/IntroOverlay';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Navbar } from './components/Navbar';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PosterArtwork } from './components/PosterArtwork';
import {
  CustomizeProfileModal,
  HelpCenterModal,
  ProfileSwitcherModal,
  SignInModal,
} from './components/ProfileModals';
import { ReelsView } from './components/ReelsView';
import { VideoPlayerModal, type ActivePlayback } from './components/VideoPlayerModal';
import { YouTubeModal } from './components/YouTubeModal';
import { AVATAR_COLORS, CATALOG } from './data/catalog';
import { TRANSLATIONS } from './data/i18n';
import type {
  AppState,
  Episode,
  LanguageCode,
  MediaTitle,
  NotificationItem,
  Profile,
  UserAccount,
  ViewId,
} from './types';
import {
  filterByView,
  filterCatalogForProfile,
  searchCatalog,
  toggleIdInList,
} from './utils/catalog';
import { usePWAInstall } from './hooks/usePWAInstall';
import { loadAppState, saveAppState } from './utils/storage';

export default function App() {
  const [appState, setAppState] = useState<AppState>(() => loadAppState());
  const [activeView, setActiveView] = useState<ViewId>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string>('ALL');
  const [heroIndex, setHeroIndex] = useState(0);

  // Intro state: skip initial intro only when ?autostart=1 is explicitly present
  const [introState, setIntroState] = useState<{
    visible: boolean;
    subtitle: string;
    durationMs: number;
  }>(() => {
    const skip =
      typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).get('autostart') === '1';
    return {
      visible: !skip,
      subtitle: 'ORIGINAL SERIES',
      durationMs: 4200,
    };
  });
  const pendingPlaybackRef = useRef<ActivePlayback | null>(null);

  // Modals & overlays
  const [detailItem, setDetailItem] = useState<MediaTitle | null>(null);
  const [playback, setPlayback] = useState<ActivePlayback | null>(null);
  const [youtubeOpen, setYoutubeOpen] = useState(false);
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [customizeProfileId, setCustomizeProfileId] = useState<string | null>(null);
  const [signInOpen, setSignInOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [installGuideOpen, setInstallGuideOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const { isInstallable, isInstalled, isIOS, inIframe, install } = usePWAInstall();

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2400);
  }, []);

  useEffect(() => {
    saveAppState(appState);
  }, [appState]);

  const activeProfile: Profile = useMemo(() => {
    return (
      appState.profiles.find((p) => p.id === appState.activeProfileId) ?? appState.profiles[0]
    );
  }, [appState.profiles, appState.activeProfileId]);

  const t = TRANSLATIONS[appState.language];

  const allowedCatalog = useMemo(
    () => filterCatalogForProfile(CATALOG, activeProfile),
    [activeProfile],
  );

  const featuredItems = useMemo(() => {
    const featured = allowedCatalog
      .filter((item) => item.featuredOrder != null)
      .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));
    return featured.length > 0 ? featured : allowedCatalog.slice(0, 2);
  }, [allowedCatalog]);

  useEffect(() => {
    if (heroIndex >= featuredItems.length) {
      setHeroIndex(0);
    }
  }, [featuredItems.length, heroIndex]);

  // Subtle auto-rotation of hero banner when idling on Home
  useEffect(() => {
    if (activeView !== 'home' || searchQuery || featuredItems.length <= 1 || detailItem || playback) {
      return;
    }
    const timer = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % featuredItems.length);
    }, 9000);
    return () => window.clearInterval(timer);
  }, [activeView, searchQuery, featuredItems.length, detailItem, playback]);

  const continueItems = useMemo(() => {
    return allowedCatalog.filter((item) => (activeProfile.progress[item.id] ?? 0) > 0);
  }, [allowedCatalog, activeProfile.progress]);

  const top10Items = useMemo(() => {
    return allowedCatalog
      .filter((item) => item.top10Rank != null)
      .sort((a, b) => (a.top10Rank ?? 99) - (b.top10Rank ?? 99));
  }, [allowedCatalog]);

  const originals = useMemo(() => allowedCatalog.filter((i) => i.isOriginal), [allowedCatalog]);
  const actionSciFi = useMemo(
    () => allowedCatalog.filter((i) => i.genres.some((g) => g === 'Action' || g === 'Sci-Fi' || g === 'Thriller')),
    [allowedCatalog],
  );
  const indianCinema = useMemo(
    () => allowedCatalog.filter((i) => i.genres.includes('Indian Cinema') || i.language === 'Hindi'),
    [allowedCatalog],
  );
  const comedyFeelGood = useMemo(
    () => allowedCatalog.filter((i) => i.genres.some((g) => g === 'Comedy' || g === 'Feel-Good')),
    [allowedCatalog],
  );

  const filteredGridItems = useMemo(() => {
    const base = searchQuery.trim()
      ? searchCatalog(CATALOG, searchQuery, activeProfile)
      : filterByView(CATALOG, activeView, activeProfile);

    if (selectedGenre === 'ALL' || searchQuery.trim()) return base;
    return base.filter((item) => item.genres.includes(selectedGenre));
  }, [searchQuery, activeView, activeProfile, selectedGenre]);

  const availableGenres = useMemo(() => {
    const base = filterByView(CATALOG, activeView, activeProfile);
    const set = new Set<string>();
    base.forEach((item) => item.genres.forEach((g) => set.add(g)));
    return Array.from(set).sort();
  }, [activeView, activeProfile]);

  const handleIntroComplete = useCallback(() => {
    setIntroState((prev) => ({ ...prev, visible: false }));
    if (pendingPlaybackRef.current) {
      const next = pendingPlaybackRef.current;
      pendingPlaybackRef.current = null;
      setPlayback(next);
    }
  }, []);

  const handleChangeView = useCallback((view: ViewId) => {
    setActiveView(view);
    setSelectedGenre('ALL');
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleLanguageChange = useCallback((language: LanguageCode) => {
    setAppState((prev) => ({ ...prev, language }));
  }, []);

  const handleToggleList = useCallback(
    (item: MediaTitle) => {
      setAppState((prev) => {
        const profiles = prev.profiles.map((p) => {
          if (p.id !== prev.activeProfileId) return p;
          const added = !p.myList.includes(item.id);
          showToast(added ? `Added "${item.title}" to My List` : `Removed "${item.title}" from My List`);
          return { ...p, myList: toggleIdInList(p.myList, item.id) };
        });
        return { ...prev, profiles };
      });
    },
    [showToast],
  );

  const handleToggleLike = useCallback((item: MediaTitle) => {
    setAppState((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) =>
        p.id === prev.activeProfileId ? { ...p, likes: toggleIdInList(p.likes, item.id) } : p,
      ),
    }));
  }, []);

  const handlePlayCatalog = useCallback(
    (item: MediaTitle, episode?: Episode) => {
      setDetailItem(null);
      const startSeconds = episode ? 0 : (activeProfile.progress[item.id] ?? 0);
      setPlayback({ mode: 'catalog', item, episode, startSeconds });
    },
    [activeProfile.progress],
  );

  const handleSaveProgress = useCallback((titleId: string, seconds: number) => {
    if (seconds < 5) return;
    setAppState((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) =>
        p.id === prev.activeProfileId
          ? { ...p, progress: { ...p.progress, [titleId]: seconds } }
          : p,
      ),
    }));
  }, []);

  const handleLaunchYouTube = useCallback(
    (video: { videoId: string; url: string; label: string }) => {
      setYoutubeOpen(false);
      setAppState((prev) => {
        const nextEntry = {
          id: `yt-${Date.now()}`,
          videoId: video.videoId,
          url: video.url,
          label: video.label,
          playedAt: 'Just now',
        };
        const deduped = prev.recentYouTube.filter((r) => r.videoId !== video.videoId);
        return { ...prev, recentYouTube: [nextEntry, ...deduped].slice(0, 8) };
      });

      pendingPlaybackRef.current = {
        mode: 'youtube',
        videoId: video.videoId,
        title: video.label,
        url: video.url,
      };
      setIntroState({
        visible: true,
        subtitle: 'YOUTUBE CINEMA',
        durationMs: 2800,
      });
    },
    [],
  );

  const handleNotificationClick = useCallback(
    (item: NotificationItem) => {
      if (item.actionType === 'youtube') {
        setYoutubeOpen(true);
      } else if (item.actionType === 'top10') {
        setActiveView('home');
        setSearchQuery('');
        window.setTimeout(() => {
          document.getElementById('top10-row')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 80);
      } else if (item.targetId) {
        const found = CATALOG.find((c) => c.id === item.targetId);
        if (found) setDetailItem(found);
      }
    },
    [],
  );

  const handleSelectProfile = useCallback(
    (id: string) => {
      const target = appState.profiles.find((p) => p.id === id);
      setAppState((prev) => ({ ...prev, activeProfileId: id }));
      setSelectedGenre('ALL');
      if (target) showToast(`Switched to ${target.name}`);
    },
    [appState.profiles, showToast],
  );

  const handleAddProfile = useCallback(
    (name: string) => {
      const newProfile: Profile = {
        id: `p-${Date.now()}`,
        name,
        color: AVATAR_COLORS[appState.profiles.length % AVATAR_COLORS.length],
        isKids: false,
        myList: [],
        likes: [],
        progress: {},
      };
      setAppState((prev) => ({
        ...prev,
        profiles: [...prev.profiles, newProfile],
        activeProfileId: newProfile.id,
      }));
      showToast(`Created profile "${name}"`);
    },
    [appState.profiles.length, showToast],
  );

  const handleSaveProfile = useCallback(
    (updated: { id: string; name: string; color: string; avatarImage?: string; isKids: boolean }) => {
      setAppState((prev) => ({
        ...prev,
        profiles: prev.profiles.map((p) => (p.id === updated.id ? { ...p, ...updated } : p)),
      }));
      showToast(`Saved profile "${updated.name}"`);
    },
    [showToast],
  );

  const handleInstallApp = useCallback(async () => {
    if (isInstallable) {
      const outcome = await install();
      if (outcome === 'accepted') {
        showToast('FILMFLIX installed successfully!');
      }
      return;
    }
    setInstallGuideOpen(true);
  }, [isInstallable, install, showToast]);

  const handleAuthAction = useCallback(() => {
    if (appState.user.signedIn) {
      setAppState((prev) => ({
        ...prev,
        user: { signedIn: false, name: '', email: '' },
      }));
      showToast('Signed out');
    } else {
      setSignInOpen(true);
    }
  }, [appState.user.signedIn, showToast]);

  const handleSignIn = useCallback(
    (user: UserAccount) => {
      setAppState((prev) => ({ ...prev, user }));
      showToast(`Signed in as ${user.name}`);
    },
    [showToast],
  );

  const customizeTarget = useMemo(
    () => appState.profiles.find((p) => p.id === customizeProfileId) ?? null,
    [appState.profiles, customizeProfileId],
  );

  const activeHero = featuredItems[heroIndex] ?? featuredItems[0];
  const isSearchActive = searchQuery.trim().length > 0;
  const showBrowseHome = activeView === 'home' && !isSearchActive;

  const viewTitleMap: Record<Exclude<ViewId, 'home' | 'reels'>, string> = {
    tv: t.navTV,
    movies: t.navMovies,
    new: t.navNew,
    mylist: t.navMyList,
  };

  return (
    <div className="min-h-screen bg-[#141414] text-white">
      <IntroOverlay
        visible={introState.visible}
        subtitle={introState.subtitle}
        durationMs={introState.durationMs}
        onComplete={handleIntroComplete}
      />

      <Navbar
        activeView={activeView}
        onChangeView={handleChangeView}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        language={appState.language}
        onLanguageChange={handleLanguageChange}
        t={t}
        activeProfile={activeProfile}
        user={appState.user}
        onOpenYouTube={() => setYoutubeOpen(true)}
        onOpenSwitcher={() => setSwitcherOpen(true)}
        onOpenCustomize={() => setCustomizeProfileId(activeProfile.id)}
        onOpenHelp={() => setHelpOpen(true)}
        onAuthAction={handleAuthAction}
        onNotificationClick={handleNotificationClick}
        isInstalled={isInstalled}
        onInstallApp={handleInstallApp}
      />

      {activeView === 'reels' && !isSearchActive ? (
        <ReelsView
          items={allowedCatalog}
          profile={activeProfile}
          t={t}
          onPlay={(item) => handlePlayCatalog(item)}
          onToggleList={handleToggleList}
          onToggleLike={handleToggleLike}
        />
      ) : (
        <main className="pb-24">
          {showBrowseHome ? (
            <>
              <HeroBanner
                featuredItems={featuredItems}
                activeIndex={heroIndex}
                onSelectIndex={setHeroIndex}
                inMyList={activeHero ? activeProfile.myList.includes(activeHero.id) : false}
                hasProgress={activeHero ? (activeProfile.progress[activeHero.id] ?? 0) > 0 : false}
                t={t}
                onPlay={(item) => handlePlayCatalog(item)}
                onMoreInfo={(item) => setDetailItem(item)}
                onToggleList={handleToggleList}
                onOpenYouTube={() => setYoutubeOpen(true)}
              />

              <div className="relative z-20 -mt-8 md:-mt-14 space-y-8 md:space-y-12 max-w-[1600px] mx-auto px-4 md:px-10">
                {continueItems.length > 0 && (
                  <CarouselRow
                    title={t.continueWatching}
                    items={continueItems}
                    profile={activeProfile}
                    variant="continue"
                    onSelect={(item) => setDetailItem(item)}
                    onPlay={(item) => handlePlayCatalog(item)}
                  />
                )}

                <CarouselRow
                  id="top10-row"
                  title={t.top10Today}
                  items={top10Items}
                  profile={activeProfile}
                  variant="top10"
                  onSelect={(item) => setDetailItem(item)}
                  onPlay={(item) => handlePlayCatalog(item)}
                />

                <CarouselRow
                  title={t.trendingNow}
                  items={allowedCatalog}
                  profile={activeProfile}
                  onSelect={(item) => setDetailItem(item)}
                  onPlay={(item) => handlePlayCatalog(item)}
                />

                <CarouselRow
                  title={t.originals}
                  items={originals}
                  profile={activeProfile}
                  onSelect={(item) => setDetailItem(item)}
                  onPlay={(item) => handlePlayCatalog(item)}
                />

                <CarouselRow
                  title={t.actionThrillers}
                  items={actionSciFi}
                  profile={activeProfile}
                  onSelect={(item) => setDetailItem(item)}
                  onPlay={(item) => handlePlayCatalog(item)}
                />

                <CarouselRow
                  title={t.indianCinema}
                  items={indianCinema}
                  profile={activeProfile}
                  onSelect={(item) => setDetailItem(item)}
                  onPlay={(item) => handlePlayCatalog(item)}
                />

                <CarouselRow
                  title={t.comedyFeelGood}
                  items={comedyFeelGood}
                  profile={activeProfile}
                  onSelect={(item) => setDetailItem(item)}
                  onPlay={(item) => handlePlayCatalog(item)}
                />
              </div>
            </>
          ) : (
            <div className="max-w-[1600px] mx-auto px-4 md:px-10 pt-24 md:pt-28 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h1 className="font-display text-4xl sm:text-5xl tracking-wide text-white">
                    {isSearchActive
                      ? `${t.searchResultsFor} "${searchQuery.trim()}"`
                      : viewTitleMap[activeView as Exclude<ViewId, 'home' | 'reels'>]}
                  </h1>
                  <p className="text-sm text-neutral-400 mt-1 tabular-nums">
                    {filteredGridItems.length} {filteredGridItems.length === 1 ? 'title' : 'titles'}
                  </p>
                </div>

                {!isSearchActive && availableGenres.length > 1 && (
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedGenre('ALL')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer whitespace-nowrap ${
                        selectedGenre === 'ALL'
                          ? 'bg-white text-black'
                          : 'bg-white/10 text-neutral-300 hover:bg-white/20'
                      }`}
                    >
                      {t.allCategories}
                    </button>
                    {availableGenres.map((genre) => (
                      <button
                        key={genre}
                        type="button"
                        onClick={() => setSelectedGenre(genre)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer whitespace-nowrap ${
                          selectedGenre === genre
                            ? 'bg-white text-black'
                            : 'bg-white/10 text-neutral-300 hover:bg-white/20'
                        }`}
                      >
                        {genre}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {filteredGridItems.length === 0 ? (
                <div className="py-20 text-center flex flex-col items-center justify-center max-w-md mx-auto space-y-4">
                  <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400">
                    <SearchX className="w-8 h-8" />
                  </div>
                  <h2 className="text-xl font-bold text-white">
                    {isSearchActive ? t.noResultsTitle : t.emptyListTitle}
                  </h2>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    {isSearchActive ? t.noResultsBody : t.emptyListBody}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedGenre('ALL');
                      setActiveView('home');
                    }}
                    className="px-5 py-2.5 rounded-lg bg-[#e50914] hover:bg-[#c90812] text-sm font-semibold text-white cursor-pointer"
                  >
                    {isSearchActive ? t.clearSearch : t.browseHome}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {filteredGridItems.map((item) => (
                    <div
                      key={item.id}
                      className="movie-card rounded-xl overflow-hidden bg-[#181818] border border-white/10 flex flex-col"
                    >
                      <button
                        type="button"
                        onClick={() => setDetailItem(item)}
                        className="relative block aspect-[16/9] overflow-hidden text-left cursor-pointer group"
                      >
                        <PosterArtwork item={item} variant="landscape" />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                          <div className="w-11 h-11 rounded-full bg-white/90 text-black flex items-center justify-center shadow-lg">
                            <Play className="w-5 h-5 fill-black ml-0.5" />
                          </div>
                        </div>
                      </button>
                      <div className="p-3.5 space-y-1.5 flex-1">
                        <div className="flex items-center gap-2 text-xs text-neutral-400 tabular-nums">
                          <span className="text-emerald-400 font-medium">{item.matchPercent}%</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.year}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.durationLabel}</span>
                        </div>
                        <p className="text-xs text-neutral-300 line-clamp-2 leading-relaxed">
                          {item.synopsis}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Quiet Footer */}
          <footer className="max-w-[1600px] mx-auto px-4 md:px-10 mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-500">
            <div className="flex items-center gap-3">
              <span className="font-display text-xl text-[#e50914] tracking-wider">FILMFLIX</span>
              <span>© {new Date().getFullYear()} FILMFLIX Streaming</span>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              {!isInstalled && (
                <button type="button" onClick={handleInstallApp} className="text-[#ff4b55] hover:text-white font-medium cursor-pointer">
                  {t.installApp}
                </button>
              )}
              <button type="button" onClick={() => setYoutubeOpen(true)} className="hover:text-neutral-300 cursor-pointer">
                {t.ytTitle}
              </button>
              <button type="button" onClick={() => setHelpOpen(true)} className="hover:text-neutral-300 cursor-pointer">
                {t.helpCenter}
              </button>
              <button type="button" onClick={() => setSwitcherOpen(true)} className="hover:text-neutral-300 cursor-pointer">
                {t.switchProfile}
              </button>
            </div>
          </footer>
        </main>
      )}

      <MobileBottomNav
        activeView={activeView}
        t={t}
        onChangeView={handleChangeView}
        onOpenYouTube={() => setYoutubeOpen(true)}
      />

      {/* Interactive Modals */}
      <DetailModal
        item={detailItem}
        catalog={allowedCatalog}
        profile={activeProfile}
        t={t}
        onClose={() => setDetailItem(null)}
        onPlay={handlePlayCatalog}
        onToggleList={handleToggleList}
        onToggleLike={handleToggleLike}
        onSelectTitle={(item) => setDetailItem(item)}
      />

      <VideoPlayerModal
        playback={playback}
        t={t}
        onClose={() => setPlayback(null)}
        onProgress={handleSaveProgress}
        onNextEpisode={(item, ep) => setPlayback({ mode: 'catalog', item, episode: ep, startSeconds: 0 })}
      />

      <YouTubeModal
        open={youtubeOpen}
        recent={appState.recentYouTube}
        t={t}
        onClose={() => setYoutubeOpen(false)}
        onPlayVideo={handleLaunchYouTube}
      />

      <ProfileSwitcherModal
        open={switcherOpen}
        profiles={appState.profiles}
        activeProfileId={activeProfile.id}
        t={t}
        onClose={() => setSwitcherOpen(false)}
        onSelect={handleSelectProfile}
        onCustomize={(id) => {
          setSwitcherOpen(false);
          setCustomizeProfileId(id);
        }}
        onAddProfile={handleAddProfile}
      />

      <CustomizeProfileModal
        profile={customizeTarget}
        t={t}
        onClose={() => setCustomizeProfileId(null)}
        onSave={handleSaveProfile}
      />

      <SignInModal
        open={signInOpen}
        t={t}
        onClose={() => setSignInOpen(false)}
        onSignIn={handleSignIn}
      />

      <HelpCenterModal
        open={helpOpen}
        t={t}
        onClose={() => setHelpOpen(false)}
        onOpenYouTube={() => setYoutubeOpen(true)}
      />

      <InstallAppModal
        open={installGuideOpen}
        isIOS={isIOS}
        inIframe={inIframe}
        language={appState.language}
        onClose={() => setInstallGuideOpen(false)}
      />

      <OfflineIndicator />

      {/* Lightweight Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-[80] bg-white text-black text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-lg shadow-xl whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
