/** Safe mail HTML sanitizer: allowlist only, strips scripts/styles/event handlers and blocks remote images by default. */

const ALLOWED_TAGS = new Set([
  'p', 'br', 'div', 'span', 'a', 'b', 'strong', 'i', 'em', 'u', 's', 'strike', 'del', 'ins',
  'code', 'pre', 'kbd', 'samp', 'var', 'blockquote', 'ul', 'ol', 'li', 'dl', 'dt', 'dd',
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'hr', 'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td',
  'caption', 'colgroup', 'col', 'img', 'sup', 'sub', 'small', 'big', 'center', 'figure', 'figcaption', 'address',
]);

const DROP_WITH_CONTENT = new Set(['script', 'style', 'iframe', 'object', 'embed', 'noscript', 'template', 'svg', 'math', 'form', 'input', 'button', 'select', 'textarea', 'link', 'meta', 'base', 'title', 'head', 'canvas', 'video', 'audio', 'source']);

const ALLOWED_ATTRS: Record<string, Set<string>> = {
  a: new Set(['href', 'title']),
  img: new Set(['src', 'alt', 'title']),
  td: new Set(['colspan', 'rowspan']),
  th: new Set(['colspan', 'rowspan']),
  col: new Set(['span']),
  colgroup: new Set(['span']),
  ol: new Set(['start']),
};

function isSafeUrl(url: string, allowMailto = true): boolean {
  const trimmed = url.trim().toLowerCase();
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return true;
  if (allowMailto && trimmed.startsWith('mailto:')) return true;
  return false;
}

export interface SanitizeResult {
  html: string;
  blockedImages: number;
  totalImages: number;
}

/** Sanitize untrusted email HTML into an allowlisted fragment string. */
export function sanitizeMailHtml(rawHtml: string, options: { allowRemoteImages: boolean; blockedLabel: (alt: string) => string }): SanitizeResult {
  let blockedImages = 0;
  let totalImages = 0;
  if (!rawHtml) return { html: '', blockedImages: 0, totalImages: 0 };
  let doc: Document;
  try {
    doc = new DOMParser().parseFromString(rawHtml, 'text/html');
  } catch {
    return { html: '', blockedImages: 0, totalImages: 0 };
  }
  const output = document.implementation.createHTMLDocument('sanitized');
  const copyNode = (source: Node, target: Node): void => {
    if (source.nodeType === Node.TEXT_NODE) {
      target.appendChild(output.createTextNode(source.textContent ?? ''));
      return;
    }
    if (source.nodeType !== Node.ELEMENT_NODE) return;
    const element = source as Element;
    const tag = element.tagName.toLowerCase();
    if (DROP_WITH_CONTENT.has(tag)) return;
    if (tag === 'img') {
      totalImages += 1;
      const src = element.getAttribute('src') ?? '';
      const alt = element.getAttribute('alt') ?? '';
      const remote = /^https?:\/\//i.test(src.trim());
      if (!options.allowRemoteImages || !isSafeUrl(src, false) || !remote) {
        blockedImages += 1;
        const placeholder = output.createElement('span');
        placeholder.setAttribute('class', 'lr-img-blocked');
        placeholder.textContent = options.blockedLabel(alt);
        target.appendChild(placeholder);
        return;
      }
      const img = output.createElement('img');
      img.setAttribute('src', src.trim());
      img.setAttribute('alt', alt.slice(0, 200));
      img.setAttribute('loading', 'lazy');
      img.setAttribute('referrerpolicy', 'no-referrer');
      target.appendChild(img);
      return;
    }
    if (!ALLOWED_TAGS.has(tag)) {
      // Unknown wrapper (font, section, main, etc.): keep safe children.
      for (const child of Array.from(element.childNodes)) copyNode(child, target);
      return;
    }
    const clean = output.createElement(tag);
    const allowed = ALLOWED_ATTRS[tag];
    if (allowed !== undefined) {
      for (const attr of Array.from(element.attributes)) {
        const name = attr.name.toLowerCase();
        if (name.startsWith('on')) continue;
        if (!allowed.has(name)) continue;
        if (name === 'href' || name === 'src') {
          if (tag === 'a' && isSafeUrl(attr.value, true)) clean.setAttribute('href', attr.value.trim());
          if (tag === 'img' && isSafeUrl(attr.value, false)) clean.setAttribute('src', attr.value.trim());
          continue;
        }
        if (name === 'colspan' || name === 'rowspan' || name === 'span' || name === 'start') {
          const num = Number(attr.value);
          if (Number.isFinite(num) && num >= 1 && num <= 100) clean.setAttribute(name, String(Math.floor(num)));
          continue;
        }
        clean.setAttribute(name, attr.value.slice(0, 500));
      }
    }
    if (tag === 'a') {
      const href = clean.getAttribute('href');
      if (href !== undefined) {
        clean.setAttribute('target', '_blank');
        clean.setAttribute('rel', 'noopener noreferrer nofollow');
      }
    }
    for (const child of Array.from(element.childNodes)) copyNode(child, clean);
    target.appendChild(clean);
  };
  const body = doc.body;
  if (body !== null) {
    for (const child of Array.from(body.childNodes)) copyNode(child, output.body!);
  }
  return { html: output.body?.innerHTML ?? '', blockedImages, totalImages };
}

/** Count remote images in HTML without sanitizing (quick pre-check). */
export function countRemoteImages(rawHtml: string): number {
  if (!rawHtml) return 0;
  const matches = rawHtml.match(/<img\b[^>]*\bsrc\s*=\s*["']?\s*https?:\/\//gi);
  return matches?.length ?? 0;
}
