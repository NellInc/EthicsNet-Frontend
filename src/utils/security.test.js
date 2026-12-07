import { describe, it, expect } from 'vitest';
import {
  safeExternalUrl,
  safeImageSrc,
  parseYouTubeId,
  parseTimeToSeconds,
  buildYouTubeEmbedUrl,
} from './security';

describe('security & media helpers', () => {
  it('allows only http and https external URLs', () => {
    expect(safeExternalUrl('https://nellinc.github.io/EthicsNet-Frontend/')).toBe(
      'https://nellinc.github.io/EthicsNet-Frontend/'
    );
    expect(safeExternalUrl('http://example.org/article?id=1')).toBe(
      'http://example.org/article?id=1'
    );
    expect(safeExternalUrl('javascript:alert(document.cookie)')).toBeNull();
    expect(safeExternalUrl('  JAVASCRIPT:alert(1) ')).toBeNull();
    expect(safeExternalUrl('data:text/html,<script>alert(1)</script>')).toBeNull();
    expect(safeExternalUrl('vbscript:msgbox(1)')).toBeNull();
    expect(safeExternalUrl('none')).toBeNull();
    expect(safeExternalUrl('')).toBeNull();
    expect(safeExternalUrl(null)).toBeNull();
  });

  it('validates image sources and blocks scriptable schemes', () => {
    expect(safeImageSrc('data:image/png;base64,iVBORw0KGgoAAAANSUhEUg==')).toBe(
      'data:image/png;base64,iVBORw0KGgoAAAANSUhEUg=='
    );
    expect(safeImageSrc('https://cdn.example.com/photo.jpg')).toBe(
      'https://cdn.example.com/photo.jpg'
    );
    expect(safeImageSrc('./ethicsnet_logo_500.png')).toBe('./ethicsnet_logo_500.png');
    expect(safeImageSrc('javascript:alert(1)')).toBeNull();
    expect(safeImageSrc('data:image/svg+xml;base64,PHN2Zz4=')).toBeNull();
    expect(safeImageSrc('data:text/html;base64,PHNjcmlwdD4=')).toBeNull();
    expect(safeImageSrc('//evil.example/track.png')).toBeNull();
  });

  it('extracts valid 11-character YouTube IDs without crashing on empty inputs', () => {
    expect(parseYouTubeId('https://www.youtube.com/watch?v=keWi0PAodhw')).toBe('keWi0PAodhw');
    expect(parseYouTubeId('https://youtu.be/keWi0PAodhw?t=10')).toBe('keWi0PAodhw');
    expect(parseYouTubeId('https://www.youtube.com/embed/keWi0PAodhw')).toBe('keWi0PAodhw');
    expect(parseYouTubeId('https://www.youtube.com/shorts/keWi0PAodhw')).toBe('keWi0PAodhw');
    expect(parseYouTubeId(null)).toBeNull();
    expect(parseYouTubeId(undefined)).toBeNull();
    expect(parseYouTubeId('https://evil.example/watch?v=short')).toBeNull();
  });

  it('parses MM:SS and HH:MM:SS timestamps safely', () => {
    expect(parseTimeToSeconds('00:00')).toBe(0);
    expect(parseTimeToSeconds('01:30')).toBe(90);
    expect(parseTimeToSeconds('01:02:03')).toBe(3723);
    expect(parseTimeToSeconds('00:75')).toBeNull();
    expect(parseTimeToSeconds(undefined)).toBeNull();
    expect(parseTimeToSeconds('')).toBeNull();
  });

  it('builds YouTube embed URLs without unrequested autoplay or inverted timestamps', () => {
    expect(
      buildYouTubeEmbedUrl('https://www.youtube.com/watch?v=keWi0PAodhw', {
        start: '00:10',
        end: '00:45',
      })
    ).toBe('https://www.youtube.com/embed/keWi0PAodhw?start=10&end=45');

    expect(
      buildYouTubeEmbedUrl('https://www.youtube.com/watch?v=keWi0PAodhw', {
        start: '00:45',
        end: '00:10',
      })
    ).toBe('https://www.youtube.com/embed/keWi0PAodhw?start=45');

    expect(buildYouTubeEmbedUrl('not-a-video')).toBeNull();
  });
});
