const YOUTUBE_ID_RE = /^[A-Za-z0-9_-]{11}$/;

/**
 * Extracts an 11-character YouTube video ID from standard watch, short, embed,
 * live, or Shorts URLs, or a raw 11-character video ID.
 */
export function extractYouTubeId(raw: string): string | null {
  const input = raw.trim();
  if (!input) return null;

  if (YOUTUBE_ID_RE.test(input)) {
    return input;
  }

  let parsed: URL;
  try {
    parsed = new URL(input.startsWith('http://') || input.startsWith('https://') ? input : `https://${input}`);
  } catch {
    return null;
  }

  const host = parsed.hostname.replace(/^www\./, '').replace(/^m\./, '').toLowerCase();

  if (host === 'youtu.be') {
    const id = parsed.pathname.split('/').filter(Boolean)[0] ?? '';
    return YOUTUBE_ID_RE.test(id) ? id : null;
  }

  if (host === 'youtube.com' || host === 'youtube-nocookie.com' || host === 'music.youtube.com') {
    const vParam = parsed.searchParams.get('v');
    if (vParam && YOUTUBE_ID_RE.test(vParam)) {
      return vParam;
    }

    const segments = parsed.pathname.split('/').filter(Boolean);
    if (segments.length >= 2 && ['embed', 'shorts', 'live', 'v'].includes(segments[0])) {
      const id = segments[1];
      return YOUTUBE_ID_RE.test(id) ? id : null;
    }
  }

  return null;
}

export function buildYouTubeEmbedUrl(videoId: string, options?: { autoplay?: boolean; mute?: boolean }): string {
  const params = new URLSearchParams({
    rel: '0',
    modestbranding: '1',
    playsinline: '1',
  });
  if (options?.autoplay !== false) params.set('autoplay', '1');
  if (options?.mute) params.set('mute', '1');
  return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
}

export function validateYouTubeInput(
  raw: string,
): { ok: true; videoId: string; normalizedUrl: string } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, error: 'Please paste a YouTube link or 11-character video ID.' };
  }
  const videoId = extractYouTubeId(trimmed);
  if (!videoId) {
    return {
      ok: false,
      error: 'Enter a valid YouTube URL (watch, youtu.be, Shorts, or embed link).',
    };
  }
  return {
    ok: true,
    videoId,
    normalizedUrl: `https://www.youtube.com/watch?v=${videoId}`,
  };
}
