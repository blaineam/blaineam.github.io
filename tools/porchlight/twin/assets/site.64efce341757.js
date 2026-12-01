(function () {
function enhance(window, scope) {
  const { document } = window;
  // Porchlight's own wording, in the site's language when one is set.
  const say = (text, ...values) => (window.porchlightText?.[text] ?? text).replace(/\{(\d)\}/g, (m, i) => values[i] ?? m);
  const root = document.body;
  const calm = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  const all = (selector) => [...scope.querySelectorAll(selector)];
  const canObserve = 'IntersectionObserver' in window;

  // Content is only hidden once we know we can show it again.
  const targets = all('[data-reveal]');
  if (targets.length && canObserve) {
    const observer = new window.IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target;
            el.classList.add('is-in');
            observer.unobserve(el);
            // Drop the stagger so later hover effects respond at once.
            window.setTimeout(() => el.classList.add('is-done'), 1200);
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px' },
    );
    root.classList.add('reveal-ready');
    targets.forEach((el) => observer.observe(el));
  }

  // Parallax photos and the gliding word bands share one scroll painter.
  const layers = all('[data-parallax]');
  const bands = all('[data-drift]');
  const floating = all('.floats').flatMap((section) => [...section.querySelectorAll('.hero__media,.split__media,.grid>li,.shots>li')]);
  if ((layers.length || bands.length || floating.length) && !calm) {
    root.classList.add('parallax-ready');
    let queued = false;
    const paint = () => {
      queued = false;
      const height = window.innerHeight || 800;
      // -1 (leaving at the top) .. 0 (centred) .. 1 (arriving at the bottom).
      const position = (el) => {
        const r = el.getBoundingClientRect();
        return Math.max(-1, Math.min(1, (r.top + r.height / 2 - height / 2) / ((height + r.height) / 2)));
      };
      for (const layer of layers) {
        const picture = layer.firstElementChild;
        const p = position(layer.parentElement);
        const kind = layer.dataset.parallax;
        const shift = (amount) => `${(-p * amount).toFixed(3)}%`;
        const moves = {
          zoom: () => `scale(${(1 + ((1 - p) / 2) * 0.18).toFixed(4)})`,
          deep: () => `translate3d(0, ${shift(16)}, 0)`,
          reverse: () => `translate3d(0, ${shift(-11)}, 0)`,
          drift: () => `translate3d(${shift(9)}, 0, 0)`,
          turn: () => `rotate(${(p * 5).toFixed(3)}deg) scale(${(1.04 + Math.abs(p) * 0.05).toFixed(4)})`,
        };
        picture.style.transform = (moves[kind] ?? (() => `translate3d(0, ${shift(8)}, 0)`))();
      }
      // Neighbours travel at different speeds, which reads as depth.
      floating.forEach((el, i) => {
        el.style.transform = `translate3d(0, ${(position(el) * [26, 54, 38][i % 3]).toFixed(1)}px, 0)`;
      });
      bands.forEach((band, i) => {
        const shift = ((1 - position(band)) / 2) * 18;
        band.firstElementChild.style.transform = `translate3d(${(i % 2 ? shift - 18 : -shift).toFixed(3)}%, 0, 0)`;
      });
    };
    const request = () => {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(paint);
    };
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    paint();
  }

  // Background videos are silent loops: they play only while on screen, wait
  // for people who prefer less motion or less data, and can always be paused.
  for (const clip of all('video[data-bgvideo]')) {
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'bgpause';
    let wanted = !calm && !window.navigator.connection?.saveData;
    let onScreen = !canObserve;
    const update = () => {
      toggle.toggleAttribute('data-paused', !wanted);
      toggle.setAttribute('aria-label', say(wanted ? 'Pause background video' : 'Play background video'));
      clip.muted = true;
      if (wanted && onScreen) clip.play()?.catch?.(() => {});
      else clip.pause();
    };
    toggle.addEventListener('click', () => {
      wanted = !wanted;
      update();
    });
    clip.closest('section').append(toggle);
    if (canObserve) {
      new window.IntersectionObserver((entries) => {
        onScreen = entries.at(-1).isIntersecting;
        update();
      }).observe(clip.closest('section'));
    }
    update();
  }

  for (const slider of all('[data-slider]')) {
    const track = slider.querySelector('.slider__track');
    const slides = [...track.children];
    if (slides.length < 2) continue;
    const fade = slider.dataset.transition === 'fade';
    const dots = slider.querySelector('.slider__dots');
    const play = slider.querySelector('.slider__play');
    let current = 0;
    const step = () => slides[1].offsetLeft - slides[0].offsetLeft;
    // With several slides in view there are fewer places to stop.
    const stops = () => {
      const size = step();
      const inView = size ? Math.max(1, Math.round(track.clientWidth / size)) : 1;
      return fade ? slides.length : Math.max(1, slides.length - inView + 1);
    };
    const mark = () => {
      [...dots.children].forEach((dot, i) => dot.setAttribute('aria-current', String(i === current)));
      if (fade) {
        slides.forEach((slide, i) => {
          slide.classList.toggle('is-current', i === current);
          slide.inert = i !== current;
        });
      }
    };
    const drawDots = () => {
      const count = stops();
      if (dots.children.length === count) return;
      dots.replaceChildren(...Array.from({ length: count }, (_, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', say('Show slide {0}', i + 1));
        dot.addEventListener('click', () => go(i));
        return dot;
      }));
      current = Math.min(current, count - 1);
      mark();
    };
    const go = (index) => {
      const count = stops();
      current = ((index % count) + count) % count;
      if (!fade) track.scrollTo?.({ left: slides[current].offsetLeft - slides[0].offsetLeft, behavior: calm ? 'auto' : 'smooth' });
      mark();
    };
    if (fade) slider.classList.add('is-fade');
    slider.classList.add('is-ready');
    drawDots();
    mark();
    window.addEventListener('resize', drawDots);
    slider.querySelector('.slider__prev').addEventListener('click', () => go(current - 1));
    slider.querySelector('.slider__next').addEventListener('click', () => go(current + 1));
    track.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      go(current + (event.key === 'ArrowLeft' ? -1 : 1));
    });
    if (fade) {
      let startX = null;
      track.addEventListener('pointerdown', (event) => {
        startX = event.clientX;
      });
      track.addEventListener('pointerup', (event) => {
        const moved = startX === null ? 0 : event.clientX - startX;
        startX = null;
        if (Math.abs(moved) > 50) go(current + (moved < 0 ? 1 : -1));
      });
    } else {
      track.addEventListener('scroll', () => {
        if (!step()) return;
        current = Math.max(0, Math.min(stops() - 1, Math.round(track.scrollLeft / step())));
        mark();
      }, { passive: true });
    }

    const seconds = Number(slider.dataset.autoplay);
    if (play) {
      // Motion starts only for people who have not asked for less of it.
      let paused = calm || !seconds;
      let held = false;
      const label = () => {
        play.toggleAttribute('data-paused', paused);
        play.setAttribute('aria-label', say(paused ? 'Play slideshow' : 'Pause slideshow'));
      };
      play.addEventListener('click', () => {
        paused = !paused;
        label();
      });
      for (const [on, value] of [['mouseenter', true], ['mouseleave', false], ['focusin', true], ['focusout', false]]) {
        track.addEventListener(on, () => {
          held = value;
        });
      }
      label();
      if (seconds) {
        window.setInterval(() => {
          if (!paused && !held && !document.hidden) go(current + 1);
        }, seconds * 1000);
      }
    }
  }

  for (const box of all('[data-compare]')) {
    const range = box.querySelector('input');
    const set = () => box.style.setProperty('--pos', `${range.value}%`);
    box.classList.add('is-ready');
    range.addEventListener('input', set);
    set();
  }

  for (const box of all('[data-countdown]')) {
    const end = new Date(box.dataset.countdown).getTime();
    const done = box.querySelector('.count__done');
    const units = box.querySelector('.count__units');
    let timer;
    const tick = () => {
      const left = Math.max(0, Math.floor((end - Date.now()) / 1000));
      const values = { d: Math.floor(left / 86400), h: Math.floor(left / 3600) % 24, m: Math.floor(left / 60) % 60, s: left % 60 };
      for (const [key, value] of Object.entries(values)) units.querySelector(`[data-unit="${key}"]`).textContent = String(value);
      if (!left) {
        // A deadline that has passed says so; it never quietly restarts.
        box.classList.remove('is-ready');
        done.hidden = false;
        window.clearInterval(timer);
      }
    };
    box.classList.add('is-ready');
    timer = window.setInterval(tick, 1000);
    tick();
  }

  // Tabs: one panel at a time, arrow keys between them.
  for (const [n, box] of all('[data-tabs]').entries()) {
    const panels = [...box.children];
    if (panels.length < 2) continue;
    const bar = document.createElement('div');
    bar.className = 'tabs-bar';
    bar.setAttribute('role', 'tablist');
    const buttons = panels.map((panel, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.id = `tab-${n}-${i}`;
      button.setAttribute('role', 'tab');
      button.setAttribute('aria-controls', panel.id);
      button.textContent = panel.querySelector('.tab__title')?.textContent ?? String(i + 1);
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', button.id);
      panel.tabIndex = 0;
      bar.append(button);
      return button;
    });
    const pick = (index, focus) => {
      const at = (index + panels.length) % panels.length;
      panels.forEach((panel, i) => {
        panel.hidden = i !== at;
        buttons[i].setAttribute('aria-selected', String(i === at));
        buttons[i].tabIndex = i === at ? 0 : -1;
      });
      if (focus) buttons[at].focus();
    };
    bar.addEventListener('click', (event) => {
      const at = buttons.indexOf(event.target.closest('[role="tab"]'));
      if (at >= 0) pick(at);
    });
    bar.addEventListener('keydown', (event) => {
      const at = buttons.indexOf(event.target);
      const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: panels.length - 1 }[event.key];
      if (to === undefined) return;
      event.preventDefault();
      pick(to, true);
    });
    box.classList.add('is-ready');
    box.prepend(bar);
    pick(0);
  }

  for (const button of all('[data-copy]')) {
    if (!window.navigator.clipboard) continue;
    button.hidden = false;
    const label = button.textContent;
    button.addEventListener('click', () => {
      window.navigator.clipboard.writeText(button.previousElementSibling.textContent).then(() => {
        button.textContent = say('Copied');
        window.setTimeout(() => { button.textContent = label; }, 2000);
      }, () => {});
    });
  }

  // Light and dark, by the visitor's choice (kept on their device only).
  for (const button of all('[data-theme-switch]')) {
    const root = document.documentElement;
    const start = button.dataset.themeSwitch;
    const now = () => root.dataset.theme || (start === 'auto' ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : start);
    const paint = () => {
      const dark = now() === 'dark';
      button.dataset.state = dark ? 'dark' : 'light';
      button.querySelector('.sr-only').textContent = say(dark ? 'Switch to light theme' : 'Switch to dark theme');
    };
    button.hidden = false;
    paint();
    button.addEventListener('click', () => {
      const next = now() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try {
        window.localStorage.setItem('porchlight-theme', next);
      } catch {
        // Private windows may refuse; it still changes for this visit.
      }
      paint();
    });
  }

  // “/” opens the search, as on many sites.
  document.addEventListener('keydown', (event) => {
    if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey || event.target.closest?.('input, textarea, select, [contenteditable]')) return;
    const open = document.querySelector('[data-site-search]');
    if (open && !open.hidden) {
      event.preventDefault();
      open.click();
    }
  });

  // Search the site's own words: a small box over the page.
  for (const button of all('[data-site-search]')) {
    button.hidden = false;
    let box = null;
    let words = null;
    button.addEventListener('click', async () => {
      if (!box) {
        box = document.createElement('dialog');
        box.className = 'finder';
        box.setAttribute('aria-label', say('Search this site'));
        const form = document.createElement('form');
        form.className = 'finder__box';
        form.method = 'dialog';
        const input = document.createElement('input');
        input.type = 'search';
        input.setAttribute('aria-label', say('Search this site'));
        input.placeholder = say('Search this site');
        const close = document.createElement('button');
        close.className = 'btn btn--ghost btn--small';
        close.textContent = say('Close');
        form.append(input, close);
        const list = document.createElement('ul');
        list.className = 'finder__list';
        const note = document.createElement('p');
        note.className = 'finder__none';
        note.setAttribute('role', 'status');
        box.append(form, list, note);
        document.body.append(box);
        const root = new URL('../', new URL(button.dataset.siteSearch, window.location.href));
        const show = () => {
          const terms = input.value.toLowerCase().split(/\s+/).filter(Boolean);
          list.replaceChildren();
          note.textContent = '';
          if (!terms.length || !words) return;
          const found = words.filter((entry) => terms.every((t) => entry.x.includes(t))).slice(0, 8);
          for (const entry of found) {
            const item = document.createElement('li');
            const link = document.createElement('a');
            link.href = new URL(entry.u, root).href;
            link.textContent = entry.h;
            const where = document.createElement('small');
            where.textContent = entry.p;
            link.append(where);
            link.addEventListener('click', () => box.close());
            item.append(link);
            list.append(item);
          }
          if (!found.length) note.textContent = say('Nothing matches. Try another word.');
        };
        input.addEventListener('input', show);
        // A search box would only clear itself on the first press.
        input.addEventListener('keydown', (event) => event.key === 'Escape' && box.close());
        box.addEventListener('click', (event) => event.target === box && box.close());
        try {
          words = await (await window.fetch(button.dataset.siteSearch)).json();
        } catch {
          words = [];
        }
      }
      box.showModal();
      box.querySelector('input').focus();
    });
  }

  // A long gallery shows its first photos until asked for the rest. Choosing a
  // category or an order means looking through all of them.
  for (const more of all('[data-show-all]')) {
    const list = scope.querySelector(`[data-gallery="${more.dataset.showAll}"]`);
    list.classList.add('is-capped');
    more.hidden = false;
    const open = () => {
      list.classList.remove('is-capped');
      more.hidden = true;
    };
    more.addEventListener('click', open);
    const section = more.closest('section');
    section.addEventListener('change', (event) => event.target.matches('[data-sort]') && open());
    section.addEventListener('click', (event) => event.target.closest('[data-filter]') && open());
  }

  // Gallery sorting: rearranges the photos already on the page.
  for (const tools of all('[data-gallery-tools]')) {
    tools.hidden = false;
    const sort = tools.querySelector('[data-sort]');
    if (!sort) continue;
    const list = scope.querySelector(`[data-gallery="${sort.dataset.sort}"]`);
    const original = [...list.children];
    const words = (item) => item.querySelector('figcaption')?.textContent || item.querySelector('img')?.alt || '';
    sort.addEventListener('change', () => {
      let order = [...original];
      if (sort.value === 'az') order.sort((a, b) => words(a).localeCompare(words(b)));
      if (sort.value === 'reverse') order.reverse();
      if (sort.value === 'shuffle') {
        for (let i = order.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [order[i], order[j]] = [order[j], order[i]];
        }
      }
      list.append(...order);
    });
  }

  for (const tools of all('[data-catalog]')) {
    const section = tools.closest('section');
    const products = [...section.querySelectorAll('[data-item]')];
    const search = tools.querySelector('input');
    const status = tools.querySelector('[role="status"]');
    const chips = [...tools.querySelectorAll('[data-filter]')];
    let category = '';
    const apply = () => {
      const words = (search?.value ?? '').trim().toLowerCase().split(/\s+/).filter(Boolean);
      let shown = 0;
      for (const product of products) {
        const match = (!category || product.dataset.category === category) && words.every((w) => product.dataset.search.includes(w));
        product.hidden = !match;
        if (match) {
          shown += 1;
          product.classList.add('is-in');
        }
      }
      status.textContent = shown === products.length ? '' : shown ? say('Showing {0} of {1}', shown, products.length) : say('Nothing matches. Try another word.');
    };
    search?.addEventListener('input', apply);
    for (const chip of chips) {
      chip.addEventListener('click', () => {
        category = chip.dataset.filter;
        chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
        apply();
      });
    }
    tools.hidden = false;
  }

  // "Save as PDF" uses the browser's own print dialog: real, selectable text.
  for (const holder of all('[data-print]')) {
    holder.querySelector('button').addEventListener('click', () => window.print());
    holder.hidden = false;
  }

  // Campaign tags (utm_...) travel with sign-ups so you can see what worked.
  const campaign = [...new URLSearchParams(window.location.search)].filter(([key]) => /^utm_[a-z_]{1,20}$/.test(key));
  for (const form of all('form[data-utm]')) {
    for (const [key, value] of campaign) {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = key;
      input.value = value.slice(0, 120);
      form.append(input);
    }
  }
}
function initSite(window, enhanceScope = enhance) {
  const { document } = window;
  // Porchlight's own wording, in the site's language when one is set.
  const say = (text, ...values) => (window.porchlightText?.[text] ?? text).replace(/\{(\d)\}/g, (m, i) => values[i] ?? m);
  const root = document.body;
  enhanceScope(window, document);

  // A see-through header turns solid once the page has moved under it.
  const clear = document.querySelector('.site-header--clear.is-over.is-sticky');
  if (clear) {
    const settle = () => clear.classList.toggle('is-stuck', window.scrollY > 80);
    window.addEventListener('scroll', settle, { passive: true });
    settle();
  }

  // Click-to-load players: no third party hears from a visitor until they ask.
  document.addEventListener('click', (event) => {
    const play = event.target.closest('.embed__play');
    if (!play || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const box = play.closest('[data-embed]');
    const frame = document.createElement('iframe');
    frame.src = box.dataset.embed;
    frame.title = box.dataset.title;
    frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    event.preventDefault();
    box.replaceChildren(frame);
    frame.focus();
  });

  // Close the phone menu with Escape or a tap outside.
  const menu = document.querySelector('.menu-toggle');
  if (menu) {
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menu.open) {
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    });
    document.addEventListener('click', (event) => {
      if (menu.open && (!menu.contains(event.target) || event.target.closest('a'))) menu.open = false;
    });
  }

  // Full-screen photo viewer on a native <dialog> (focus trap and Esc built in).
  let dialog;
  let group = [];
  let position = 0;
  const show = (index) => {
    position = (index + group.length) % group.length;
    const link = group[position];
    const img = dialog.querySelector('img');
    img.src = link.href;
    img.alt = link.querySelector('img').alt;
    dialog.querySelector('.lightbox__caption').textContent = link.dataset.caption || '';
    dialog.querySelector('.lightbox__count').textContent = `${position + 1} / ${group.length}`;
  };
  // The viewer's slideshow moves only when someone presses play.
  let timer = 0;
  const playing = (on) => {
    window.clearInterval(timer);
    timer = on ? window.setInterval(() => show(position + 1), 4000) : 0;
    const button = dialog.querySelector('[data-act="play"]');
    button.hidden = group.length < 2;
    button.textContent = say(on ? 'Pause slideshow' : 'Play slideshow');
  };
  // Photos filtered out of sight are not part of the show.
  const photos = (id) => [...document.querySelectorAll(`a[data-lightbox="${id}"]`)].filter((a) => !a.closest('[hidden]'));
  const open = (id, link, play) => {
    if (!dialog) build();
    if (typeof dialog.showModal !== 'function') return false;
    group = photos(id);
    if (!group.length) return false;
    show(Math.max(0, group.indexOf(link)));
    dialog.showModal();
    playing(play);
    return true;
  };
  const build = () => {
    dialog = document.createElement('dialog');
    dialog.className = 'lightbox';
    dialog.setAttribute('aria-label', say('Photo viewer'));
    dialog.innerHTML =
      '<div class="lightbox__bar"><span class="lightbox__count" aria-live="polite"></span><button type="button" data-act="play"></button><button type="button" data-act="close">Close</button></div><img alt=""><div class="lightbox__foot"><button type="button" data-act="prev" aria-label="Previous photo">&#8249;</button><p class="lightbox__caption"></p><button type="button" data-act="next" aria-label="Next photo">&#8250;</button></div>';
    dialog.querySelector('[data-act="close"]').textContent = say('Close');
    dialog.querySelector('[data-act="prev"]').setAttribute('aria-label', say('Previous photo'));
    dialog.querySelector('[data-act="next"]').setAttribute('aria-label', say('Next photo'));
    dialog.addEventListener('click', (event) => {
      const act = event.target.dataset.act;
      if (act === 'play') playing(!timer);
      if (act === 'close') dialog.close();
      // Stepping by hand stops the show.
      if (act === 'prev' || act === 'next') {
        playing(false);
        show(position + (act === 'next' ? 1 : -1));
      }
    });
    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') show(position - 1);
      if (event.key === 'ArrowRight') show(position + 1);
    });
    let startX = null;
    dialog.addEventListener('pointerdown', (event) => {
      startX = event.clientX;
    });
    dialog.addEventListener('pointerup', (event) => {
      const moved = startX === null ? 0 : event.clientX - startX;
      startX = null;
      if (Math.abs(moved) > 60) show(position + (moved < 0 ? 1 : -1));
    });
    dialog.addEventListener('close', () => playing(false));
    root.append(dialog);
  };
  document.addEventListener('click', (event) => {
    const start = event.target.closest('[data-play]');
    if (start) {
      open(start.dataset.play, null, true);
      return;
    }
    const link = event.target.closest('a[data-lightbox]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
    if (open(link.dataset.lightbox, link, false)) event.preventDefault();
  });
}
function cheerMatches(item, date) {
  const pad = (n) => String(n).padStart(2, '0');
  const year = date.getFullYear();
  const monthDay = `${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  const within = (from, to) => (from <= to ? monthDay >= from && monthDay <= to : monthDay >= from || monthDay <= to);
  if (item.from) {
    const to = item.to || item.from;
    if (item.from.length === 10) {
      const today = `${year}-${monthDay}`;
      return today >= item.from && today <= (to.length === 10 ? to : item.from);
    }
    return within(item.from, to.length === 5 ? to : item.from);
  }
  const noon = (days) => new Date(year, date.getMonth(), date.getDate() + days, 12);
  const calendar = (name, day, month) => {
    try {
      const parts = new Intl.DateTimeFormat(`en-US-u-ca-${name}`, { day: 'numeric', month }).formatToParts(day);
      const read = (type) => parts.find((p) => p.type === type)?.value ?? '';
      return { month: read('month'), day: Number(read('day')) };
    } catch {
      return { month: '', day: 0 };
    }
  };
  const fixed = {
    newyear: ['12-31', '01-02'], valentine: ['02-07', '02-14'], stpatrick: ['03-14', '03-17'], spring: ['03-20', '04-30'],
    pride: ['06-01', '06-30'], july4: ['07-01', '07-04'], summer: ['06-21', '08-31'], halloween: ['10-15', '10-31'],
    autumn: ['09-22', '11-30'], winter: ['12-01', '12-30'], winterseason: ['12-01', '02-29'],
  }[item.id];
  if (fixed) return within(fixed[0], fixed[1]);
  if (item.id === 'easter') {
    // The Gregorian rule (Meeus/Jones/Butcher).
    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
    const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const sunday = new Date(year, Math.floor((h + l - 7 * m + 114) / 31) - 1, ((h + l - 7 * m + 114) % 31) + 1, 12);
    const away = Math.round((noon(0) - sunday) / 864e5);
    return away >= -7 && away <= 1;
  }
  if (item.id === 'thanksgiving') {
    // The fourth Thursday of November, plus its weekend.
    const fourth = 1 + ((4 - new Date(year, 10, 1).getDay() + 7) % 7) + 21;
    return date.getMonth() === 10 && date.getDate() <= fourth + 3;
  }
  if (item.id === 'lunar') {
    // The eve is part of the party, and covers new moons right at midnight.
    return [0, 1].some((ahead) => {
      const lunar = calendar('chinese', noon(ahead), 'numeric');
      return lunar.month === '1' && lunar.day >= 1 && lunar.day <= (ahead ? 1 : 15);
    });
  }
  if (item.id === 'ramadan') return calendar('islamic-umalqura', noon(0), 'numeric').month === '9';
  if (item.id === 'eid') {
    const hijri = calendar('islamic-umalqura', noon(0), 'numeric');
    return hijri.month === '10' && hijri.day <= 3;
  }
  if (item.id === 'hanukkah') {
    // It begins at sundown the evening before, so that day counts too.
    for (let back = -1; back < 8; back += 1) {
      const hebrew = calendar('hebrew', noon(-back), 'long');
      if (hebrew.month === 'Kislev' && hebrew.day === 25) return true;
    }
  }
  return false;
}
function initCheer(window, config, matches, today = new Date()) {
  const { document } = window;
  const item = config.always ? config.items[0] : config.items.find((x) => matches(x, today));
  if (!item || document.body.classList.contains('no-cheer')) return () => {};
  const key = `porchlight-cheer-${item.id}-${today.getFullYear()}`;
  const remember = config.remember !== false;
  try {
    if (remember && window.localStorage.getItem(key) === 'off') return () => {};
  } catch {
    // Private windows may refuse storage; the decorations simply return.
  }
  const make = (tag, className, parent) => {
    const el = document.createElement(tag);
    el.className = className;
    parent?.append(el);
    return el;
  };
  const root = make('div', `cheer cheer--${item.id}`, document.body);
  const art = make('div', 'cheer__art', root);
  art.setAttribute('aria-hidden', 'true');
  const color = (i) => item.colors[i % item.colors.length] || 'currentColor';
  const small = window.matchMedia?.('(max-width: 640px)').matches;
  if (item.garland) {
    const garland = make('div', `cheer__garland cheer__garland--${item.garland}`, art);
    const bar = document.querySelector('.site-header');
    if (bar?.offsetHeight) garland.style.setProperty('--top', `${bar.offsetHeight}px`);
    const count = small ? 11 : 26;
    for (let i = 0; i < count; i += 1) {
      const bulb = make('i', '', garland);
      bulb.style.setProperty('--c', color(i));
      // Each hangs along a gentle swag.
      bulb.style.setProperty('--drop', `${Math.round(Math.abs(Math.sin((i / count) * Math.PI * 4)) * 24)}px`);
      bulb.style.setProperty('--delay', `${((i * 7) % 11) / 4}s`);
    }
  }
  if (item.effect && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    const count = small ? 14 : 30;
    const sky = make('div', `cheer__sky cheer__sky--${item.effect}`, art);
    // A steady scatter: the same every visit, with no two alike side by side.
    const spread = (i, salt) => ((i * 61 + salt * 37) % 101) / 101;
    for (let i = 0; i < count; i += 1) {
      const bit = make('b', '', sky);
      bit.style.setProperty('--x', `${Math.round(((i + spread(i, 1)) / count) * 100)}%`);
      bit.style.setProperty('--y', `${Math.round(spread(i, 5) * 100)}%`);
      bit.style.setProperty('--size', `${(0.5 + spread(i, 2) * 0.7).toFixed(2)}rem`);
      bit.style.setProperty('--time', `${(9 + spread(i, 3) * 12).toFixed(1)}s`);
      bit.style.setProperty('--delay', `-${(spread(i, 4) * 20).toFixed(1)}s`);
      bit.style.setProperty('--c', color(i));
    }
  }
  const down = () => root.remove();
  // A named landmark, so screen reader users can find it and switch it off.
  const note = make('aside', `cheer__note${item.greeting ? '' : ' cheer__note--bare'}`, root);
  note.setAttribute('aria-label', item.greeting || config.close);
  if (item.greeting) make('span', '', note).textContent = item.greeting;
  // The greeting folds away by itself, so it never sits over a button for long.
  const fold = () => window.setTimeout(() => note.classList.add('cheer__note--bare'), 7000);
  if (item.greeting && small && window.scrollY < 320) {
    // A phone's first screen has no room to spare: say hello after a scroll.
    note.classList.add('cheer__note--bare');
    const hello = () => {
      if (window.scrollY < 320) return;
      window.removeEventListener('scroll', hello);
      note.classList.remove('cheer__note--bare');
      fold();
    };
    window.addEventListener('scroll', hello, { passive: true });
  } else if (item.greeting) fold();
  const close = make('button', '', note);
  close.type = 'button';
  close.textContent = '×';
  close.setAttribute('aria-label', config.close);
  close.title = config.close;
  close.addEventListener('click', () => {
    try {
      if (remember) window.localStorage.setItem(key, 'off');
    } catch {
      // Still taken down for this visit.
    }
    down();
  });
  return down;
}
initSite(window, enhance);
initCheer(window, {"always":false,"items":[{"id":"newyear","from":"","to":"","greeting":"","effect":"confetti","garland":"lights","colors":["#ffd166","#ef476f","#4cc9f0","#b388ff"]},{"id":"winter","from":"","to":"","greeting":"","effect":"snow","garland":"lights","colors":["#ff4d4d","#3ddc84","#ffd166","#4cc9f0","#ff70d1"]}],"close":"Turn off decorations"}, cheerMatches);
})();
