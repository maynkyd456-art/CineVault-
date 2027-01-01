export type ViewId = 'home' | 'tv' | 'movies' | 'new' | 'mylist' | 'reels';

export type LanguageCode = 'en' | 'hi' | 'es' | 'fr';

export type MediaKind = 'movie' | 'tv';

export interface Episode {
  id: string;
  number: number;
  title: string;
  durationMin: number;
  synopsis: string;
}

export interface ArtStyle {
  palette: [string, string, string];
  accent: string;
  motif: 'noir' | 'horizon' | 'prism' | 'signal' | 'crown' | 'vault' | 'ocean' | 'pulse';
}

export interface MediaTitle {
  id: string;
  title: string;
  kind: MediaKind;
  year: number;
  maturity: string;
  matchPercent: number;
  quality: string;
  durationLabel: string;
  durationSeconds: number;
  genres: string[];
  language: string;
  synopsis: string;
  cast: string[];
  director: string;
  isOriginal?: boolean;
  isNew?: boolean;
  top10Rank?: number;
  featuredOrder?: number;
  image?: string;
  backdrop?: string;
  art: ArtStyle;
  reelCaption: string;
  reelLikes: number;
  episodes?: Episode[];
}

export interface Profile {
  id: string;
  name: string;
  color: string;
  avatarImage?: string;
  isKids: boolean;
  myList: string[];
  likes: string[];
  progress: Record<string, number>; // titleId -> seconds watched
}

export interface RecentYouTubeItem {
  id: string;
  videoId: string;
  url: string;
  label: string;
  playedAt: string;
}

export interface UserAccount {
  signedIn: boolean;
  name: string;
  email: string;
}

export interface NotificationItem {
  id: string;
  code: string;
  gradient: string;
  title: string;
  body: string;
  actionType: 'title' | 'youtube' | 'top10';
  targetId?: string;
}

export interface AppState {
  profiles: Profile[];
  activeProfileId: string;
  language: LanguageCode;
  user: UserAccount;
  recentYouTube: RecentYouTubeItem[];
}
