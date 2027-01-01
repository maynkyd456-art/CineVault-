import { DEFAULT_PROFILES, DEFAULT_RECENT_YOUTUBE } from '../data/catalog';
import type { AppState } from '../types';

const STORAGE_KEY = 'filmflix_app_state_v1';

export function getDefaultState(): AppState {
  return {
    profiles: DEFAULT_PROFILES,
    activeProfileId: DEFAULT_PROFILES[0].id,
    language: 'en',
    user: {
      signedIn: false,
      name: '',
      email: '',
    },
    recentYouTube: DEFAULT_RECENT_YOUTUBE,
  };
}

export function loadAppState(): AppState {
  if (typeof window === 'undefined') return getDefaultState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const fallback = getDefaultState();
    const profiles = Array.isArray(parsed.profiles) && parsed.profiles.length > 0 ? parsed.profiles : fallback.profiles;
    const activeExists = profiles.some((p) => p.id === parsed.activeProfileId);
    return {
      profiles,
      activeProfileId: activeExists && parsed.activeProfileId ? parsed.activeProfileId : profiles[0].id,
      language: parsed.language && ['en', 'hi', 'es', 'fr'].includes(parsed.language) ? parsed.language : 'en',
      user: parsed.user && typeof parsed.user.signedIn === 'boolean' ? parsed.user : fallback.user,
      recentYouTube: Array.isArray(parsed.recentYouTube) ? parsed.recentYouTube.slice(0, 8) : fallback.recentYouTube,
    };
  } catch {
    return getDefaultState();
  }
}

export function saveAppState(state: AppState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}
