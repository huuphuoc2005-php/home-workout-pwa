export type ParsedVideoSource =
  | { kind: 'empty' }
  | { kind: 'youtube'; youtubeId: string; raw: string }
  | { kind: 'direct'; src: string; raw: string };

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

export const extractYouTubeId = (input: string): string | null => {
  const trimmed = input.trim();
  if (!trimmed) return null;

  if (YOUTUBE_ID_REGEX.test(trimmed)) {
    return trimmed;
  }

  try {
    const normalized =
      trimmed.startsWith('http://') || trimmed.startsWith('https://')
        ? trimmed
        : `https://${trimmed}`;
    const url = new URL(normalized);
    const host = url.hostname.replace(/^www\./, '').toLowerCase();

    if (host === 'youtu.be') {
      const id = url.pathname.split('/').filter(Boolean)[0];
      return id && YOUTUBE_ID_REGEX.test(id) ? id : null;
    }

    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      const vParam = url.searchParams.get('v');
      if (vParam && YOUTUBE_ID_REGEX.test(vParam)) return vParam;

      const segments = url.pathname.split('/').filter(Boolean);
      if (
        segments.length >= 2 &&
        (segments[0] === 'embed' || segments[0] === 'shorts' || segments[0] === 'live')
      ) {
        const candidate = segments[1];
        if (YOUTUBE_ID_REGEX.test(candidate)) return candidate;
      }
    }
  } catch {
    // Không phải URL hợp lệ -> thử kiểm tra dạng đường dẫn video trực tiếp
  }

  return null;
};

export const parseVideoSource = (raw?: string): ParsedVideoSource => {
  const trimmed = (raw || '').trim();
  if (!trimmed) {
    return { kind: 'empty' };
  }

  const ytId = extractYouTubeId(trimmed);
  if (ytId) {
    return { kind: 'youtube', youtubeId: ytId, raw: trimmed };
  }

  // Khi deploy lên Vercel: nếu cấu hình VITE_VIDEO_BASE_URL, tự động ghép tên file video vào URL ngoài
  const baseUrl = (import.meta.env.VITE_VIDEO_BASE_URL || '')
    .trim()
    .replace(/\/+$/, '');
  if (baseUrl && (trimmed.startsWith('/Video/') || trimmed.startsWith('/videos/'))) {
    const fileName = trimmed.replace(/^\/(Video|videos)\//, '');
    return { kind: 'direct', src: `${baseUrl}/${fileName}`, raw: trimmed };
  }

  return { kind: 'direct', src: trimmed, raw: trimmed };
};

