const DEFAULT_PUBLIC_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

function upsertMetaTag(name, content) {
  if (typeof document === 'undefined' || !content) return;
  let tag = document.head.querySelector(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function setPageMetadata({
  title,
  description,
  robots = DEFAULT_PUBLIC_ROBOTS,
} = {}) {
  if (typeof document === 'undefined') return;
  if (title) {
    document.title = title;
  }
  if (robots) {
    upsertMetaTag('robots', robots);
  }
  if (description) {
    upsertMetaTag('description', description);
  }
}

export { DEFAULT_PUBLIC_ROBOTS };
