// Kleine DOM-Helfer.

export function el(tag, cls = '', html = '') {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
}

export function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export function fmt(n) {
  return Math.round(n).toLocaleString('de-DE');
}

// Zählt eine Zahl in einem Element hoch.
export function countUp(node, from, to, ms = 900) {
  const t0 = performance.now();
  return new Promise(res => {
    const step = now => {
      const k = Math.min(1, (now - t0) / ms);
      const e = 1 - (1 - k) ** 3;
      node.textContent = fmt(from + (to - from) * e);
      if (k < 1) requestAnimationFrame(step); else res();
    };
    requestAnimationFrame(step);
  });
}

export function modal(html, cls = '', onClose = null) {
  const back = el('div', 'modal-back');
  const box = el('div', 'modal ' + cls, html);
  back.appendChild(box);
  document.getElementById('ui').appendChild(back);
  requestAnimationFrame(() => back.classList.add('show'));
  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    onClose?.();
    back.classList.remove('show');
    setTimeout(() => back.remove(), 250);
  };
  back.addEventListener('pointerdown', e => { if (e.target === back) close(); });
  return { back, box, close };
}

export const sleep = ms => new Promise(r => setTimeout(r, ms));
