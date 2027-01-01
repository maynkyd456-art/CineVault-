import type { MediaTitle, Profile, ViewId } from '../types';

const KIDS_RATINGS = new Set(['U', 'PG', 'G', 'TV-Y', 'TV-G']);

export function filterCatalogForProfile(items: MediaTitle[], profile: Profile): MediaTitle[] {
  if (!profile.isKids) return items;
  return items.filter((item) => KIDS_RATINGS.has(item.maturity));
}

export function filterByView(items: MediaTitle[], view: ViewId, profile: Profile): MediaTitle[] {
  const allowed = filterCatalogForProfile(items, profile);
  switch (view) {
    case 'tv':
      return allowed.filter((item) => item.kind === 'tv');
    case 'movies':
      return allowed.filter((item) => item.kind === 'movie');
    case 'new':
      return allowed.filter((item) => item.isNew || item.top10Rank != null);
    case 'mylist': {
      const set = new Set(profile.myList);
      return allowed.filter((item) => set.has(item.id));
    }
    default:
      return allowed;
  }
}

export function searchCatalog(items: MediaTitle[], query: string, profile: Profile): MediaTitle[] {
  const trimmed = query.trim().toLowerCase();
  const allowed = filterCatalogForProfile(items, profile);
  if (!trimmed) return allowed;
  return allowed.filter((item) => {
    const haystack = [
      item.title,
      item.synopsis,
      item.director,
      item.language,
      item.kind === 'tv' ? 'tv show series' : 'movie film',
      ...item.genres,
      ...item.cast,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(trimmed);
  });
}

export function getRelatedTitles(target: MediaTitle, catalog: MediaTitle[], limit = 6): MediaTitle[] {
  const targetGenres = new Set(target.genres);
  return catalog
    .filter((item) => item.id !== target.id)
    .map((item) => {
      let score = item.kind === target.kind ? 1 : 0;
      for (const g of item.genres) {
        if (targetGenres.has(g)) score += 2;
      }
      if (item.language === target.language) score += 1;
      return { item, score };
    })
    .sort((a, b) => b.score - a.score || b.item.matchPercent - a.item.matchPercent)
    .slice(0, limit)
    .map((entry) => entry.item);
}

export function getProgressRatio(title: MediaTitle, profile: Profile): number {
  const watched = profile.progress[title.id] ?? 0;
  if (watched <= 0 || title.durationSeconds <= 0) return 0;
  return Math.min(1, Math.max(0.03, watched / title.durationSeconds));
}

export function formatPlaybackTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  if (hrs > 0) {
    return `${hrs}:${pad(mins)}:${pad(secs)}`;
  }
  return `${mins}:${pad(secs)}`;
}

export function formatCompactCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  return String(n);
}

export function toggleIdInList(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((item) => item !== id) : [id, ...list];
}
