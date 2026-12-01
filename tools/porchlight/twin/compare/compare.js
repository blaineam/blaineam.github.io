const PAGES = { home: ['/', '../'], es: ['/apps/enter-space/', '../enter-space/'] };
const $ = (id) => document.getElementById(id);
const frames = [$('a'), $('b')];

function fit() {
  const width = Number($('size').value);
  for (const frame of frames) {
    const box = frame.parentElement;
    const scale = Math.min(1, box.clientWidth / width);
    frame.style.width = `${width}px`;
    frame.style.height = `${box.clientHeight / scale}px`;
    frame.style.transform = `translateX(-50%) scale(${scale})`;
  }
}

function show() {
  PAGES[$('page').value].forEach((url, i) => {
    frames[i].src = url;
    $(i ? 'link-b' : 'link-a').href = url;
  });
}

// The pages are different lengths, so they are kept at the same fraction.
let leader = null;
function follow(from, to) {
  if (!$('together').checked || leader === to) return;
  leader = from;
  clearTimeout(follow.done);
  follow.done = setTimeout(() => { leader = null; }, 150);
  try {
    const a = from.contentWindow;
    const b = to.contentWindow;
    const reach = (w) => Math.max(1, w.document.documentElement.scrollHeight - w.innerHeight);
    b.scrollTo({ top: (a.scrollY / reach(a)) * reach(b), behavior: 'instant' });
  } catch {
    // A page that cannot be reached simply scrolls on its own.
  }
}

frames.forEach((frame, i) => frame.addEventListener('load', () => {
  try {
    frame.contentWindow.addEventListener('scroll', () => follow(frame, frames[1 - i]), { passive: true });
  } catch {
    // Same as above.
  }
}));
$('page').addEventListener('change', show);
$('size').addEventListener('change', fit);
addEventListener('resize', fit);
show();
fit();
