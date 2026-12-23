import { useEffect, useState } from 'react';

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Some embedded viewers refuse the clipboard API, so fall back to a selected text area.
    const area = document.createElement('textarea');
    area.value = text;
    area.style.cssText = 'position:fixed;opacity:0';
    // Outside an open dialog nothing can be selected.
    (document.querySelector('dialog[open]') || document.body).append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  }
}

// The icon as drawn on the page, as a file of its own: Figma's colour, and ids that differ from other icons'.
export function iconSvg(drawn, id) {
  const svg = drawn.cloneNode(true);
  svg.removeAttribute('aria-hidden');
  // A few icons reach just past 24px, so the file grows with them like Figma's own export.
  const { x, y, width, height } = drawn.getBBox();
  const [w, h] = [x + width, y + height].map((end) => Math.max(24, Math.ceil(end - 0.01)));
  svg.setAttribute('width', w);
  svg.setAttribute('height', h);
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  const prefix = drawn.querySelector('[id]')?.id.replace(/-\d+$/, '');
  const code = new XMLSerializer().serializeToString(svg).replaceAll('currentColor', '#1B1C1E');
  return prefix ? code.replaceAll(prefix, id) : code;
}

// Gives 'Copied' or 'Copy failed' for a moment after each copy.
export function useCopy() {
  const [state, setState] = useState('');
  useEffect(() => {
    if (!state) return;
    const timer = setTimeout(() => setState(''), 1800);
    return () => clearTimeout(timer);
  }, [state]);
  return [state, async (text) => setState((await copyText(text)) ? 'Copied' : 'Copy failed')];
}
