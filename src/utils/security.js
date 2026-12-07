/**
 * Security & media URL validation helpers.
 * Prevents javascript:/data: XSS in external anchors, broken YouTube embeds,
 * and unguarded time-string indexing crashes.
 */

export function safeExternalUrl(raw) {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.toLowerCase() === 'none') return null;
  try {
    const parsed = new URL(trimmed);
    if ((parsed.protocol === 'https:' || parsed.protocol === 'http:') && parsed.hostname) {
      return parsed.href;
    }
    return null;
  } catch {
    return null;
  }
}

export function safeImageSrc(raw) {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (/^data:image\/(png|jpe?g|gif|webp);base64,[a-z0-9+/=\s]+$/i.test(trimmed)) {
    return trimmed;
  }
  if ((trimmed.startsWith('./') || trimmed.startsWith('/')) && !trimmed.startsWith('//')) {
    return trimmed;
  }
  return safeExternalUrl(trimmed);
}

export function parseYouTubeId(raw) {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./i, '').toLowerCase();
    let candidate = null;

    if (host === 'youtu.be') {
      candidate = parsed.pathname.split('/').filter(Boolean)[0] || null;
    } else if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      if (parsed.pathname === '/watch') {
        candidate = parsed.searchParams.get('v');
      } else {
        const parts = parsed.pathname.split('/').filter(Boolean);
        if ((parts[0] === 'embed' || parts[0] === 'v' || parts[0] === 'shorts') && parts[1]) {
          candidate = parts[1];
        } else if (parts[0] === 'u' && parts[2]) {
          candidate = parts[2];
        }
      }
    }

    return candidate && /^[A-Za-z0-9_-]{11}$/.test(candidate) ? candidate : null;
  } catch {
    const regExp = /^.*((youtu\.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
    const match = trimmed.match(regExp);
    return match && /^[A-Za-z0-9_-]{11}$/.test(match[7]) ? match[7] : null;
  }
}

export function parseTimeToSeconds(raw) {
  if (typeof raw === 'number' && Number.isFinite(raw) && raw >= 0) {
    return Math.floor(raw);
  }
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!/^\d{1,2}:\d{2}(:\d{2})?$/.test(trimmed)) return null;
  const parts = trimmed.split(':').map(Number);
  if (parts.some((n) => Number.isNaN(n) || n < 0)) return null;
  if (parts.length === 2) {
    const [minutes, seconds] = parts;
    if (seconds >= 60) return null;
    return minutes * 60 + seconds;
  }
  const [hours, minutes, seconds] = parts;
  if (minutes >= 60 || seconds >= 60) return null;
  return hours * 3600 + minutes * 60 + seconds;
}

export function buildYouTubeEmbedUrl(rawUrl, options = {}) {
  const videoId = parseYouTubeId(rawUrl);
  if (!videoId) return null;

  const params = new URLSearchParams();
  const startSeconds = parseTimeToSeconds(options.start);
  const endSeconds = parseTimeToSeconds(options.end);

  if (startSeconds !== null && startSeconds >= 0) {
    params.set('start', String(startSeconds));
  }
  if (endSeconds !== null && endSeconds > 0 && (startSeconds === null || endSeconds > startSeconds)) {
    params.set('end', String(endSeconds));
  }
  if (options.autoplay === true) {
    params.set('autoplay', '1');
  }

  const query = params.toString();
  return `https://www.youtube.com/embed/${videoId}${query ? `?${query}` : ''}`;
}
