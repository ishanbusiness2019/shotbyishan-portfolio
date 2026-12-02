/* SHOTBYISHAN — renders the page from data/site-data.js. No dependencies. */
{
  const S = window.SITE;
  const $ = (q, el = document) => el.querySelector(q);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pad = n => String(n).padStart(2, '0');
  const ytUrl = id => `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`;
  // official YouTube thumbnails, stored locally in assets/img/yt/<id>.jpg (w.thumb overrides)
  const ytThumb = w => w.thumb || `assets/img/yt/${w.youtubeId}.jpg`;
  const igUrl = id => `https://www.instagram.com/reel/${encodeURIComponent(id)}/`;
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
  const img = (base, alt, sizes, cls = '') =>
    `<img class="${cls}" src="${esc(base)}-800.webp" srcset="${esc(base)}-800.webp 800w, ${esc(base)}-1600.webp 1600w" sizes="${sizes}" alt="${esc(alt)}" loading="lazy" decoding="async">`;

  if (!S) { console.error('site-data.js did not load'); }
  else {

  /* ---------- video poster frame (YouTube thumbnail with graceful fallback) */
  const frame = w => `
    <button class="frame" type="button" data-play="${esc(w.id)}" aria-label="Play ${esc(w.artist)} — ${esc(w.title)}">
      <img src="${esc(ytThumb(w))}" data-yt="${esc(w.youtubeId)}" alt="" loading="lazy" decoding="async">
      <span class="frame__card" aria-hidden="true"><span>${esc(w.artist)}</span><strong>${esc(w.title)}</strong></span>
      <span class="frame__play"><b>${PLAY}</b>Play</span>
    </button>`;

  const work = S.work || [];
  const byId = Object.fromEntries(work.map(w => [w.id, w]));
  const featured = work.filter(w => w.featured);
  const cases = featured.filter(w => w.notes && w.notes.length);
  const rest = featured.filter(w => !(w.notes && w.notes.length));

  $('#cases').innerHTML = cases.map(w => `
    <article class="case rv" data-tags="${esc((w.tags || []).join(' '))}">
      <div class="case__media">${frame(w)}</div>
      <div class="case__text">
        <p class="case__kicker">${esc(w.category)} · ${esc(w.style)}</p>
        <h3 class="case__title">${esc(w.title)}</h3>
        <p class="case__artist">${esc(w.artist)}</p>
        ${w.role ? `<dl><div><dt>Role</dt><dd>${esc(w.role)}</dd></div></dl>` : ''}
        <ul>${w.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>
      </div>
    </article>`).join('');

  $('#work-grid').innerHTML = rest.map(w => `
    <article class="card rv" data-tags="${esc((w.tags || []).join(' '))}">
      ${frame(w)}
      <div class="card__meta">
        <h4 class="card__title">${esc(w.title)}</h4>
        <p class="card__artist">${esc(w.artist)}</p>
        ${w.role ? `<p class="card__role">${esc(w.role)}</p>` : ''}
      </div>
    </article>`).join('');

  // thumbnail fallback chain: local copy → YouTube hq → typographic title card
  const wireThumbs = root => root.querySelectorAll('img[data-yt]').forEach(im => {
    const next = () => {
      if (!im.dataset.tried) { im.dataset.tried = 1; im.src = `https://i.ytimg.com/vi/${im.dataset.yt}/hqdefault.jpg`; }
      else im.closest('.frame')?.classList.add('is-fallback');
    };
    im.addEventListener('error', next);
    im.addEventListener('load', () => { if (im.naturalWidth <= 120) next(); }); // YouTube's grey "no thumbnail" image
    if (im.complete && im.naturalWidth === 0 && im.src) next();
  });
  wireThumbs(document);

  /* ---------- disciplines strip */
  $('#disc').innerHTML = (S.disciplines || []).map(d => `
    <li class="rv"><a href="${esc(d.link || '#work')}"><h3>${esc(d.name)}</h3><p>${esc(d.proof)}</p></a></li>`).join('');

  /* ---------- discipline filter */
  const fBtns = [...document.querySelectorAll('#filters [data-f]')];
  fBtns.forEach(b => b.addEventListener('click', () => {
    const f = b.dataset.f;
    fBtns.forEach(x => { const on = x === b; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', String(on)); });
    let shown = 0, more = 0;
    document.querySelectorAll('#cases .case, #work-grid .card').forEach(el => {
      const ok = f === 'all' || el.dataset.tags.split(' ').includes(f);
      el.classList.toggle('is-hidden', !ok); if (ok) { shown++; if (el.classList.contains('card')) more++; }
    });
    $('#more-title').classList.toggle('is-hidden', !more);
    $('#filters-empty').hidden = shown > 0;
  }));

  const reels = S.reels || [];

  /* ---------- showcase: continuous cinematic strip of YouTube + Instagram work.
     Lightweight: only thumbnails load; a muted preview starts on hover (one at a time);
     full playback opens on click in the viewer. */
  {
    const track = $('#sc-track'), vp = $('#sc-viewport'), box = $('#showcase');
    const yt = work.map(w => ({ k: 'yt', w }));
    // only reels with real visuals go in the strip; the rest stay in the archive
    const ig = reels.map((r, i) => ({ k: 'ig', r, n: i + 1 })).filter(x => x.r.showcase && (x.r.poster || x.r.preview));
    const G0 = S.gallery || [];
    const st = (S.showcaseStills || []).map(x => ({ k: 'st', x, gi: G0.findIndex(g => g.src === x.src) }));
    // rhythm: two productions, one reel, one on-set still — so every screen shows a mix of work types
    const others = [];
    for (let i = 0; i < Math.max(ig.length, st.length); i++) { if (ig[i]) others.push(ig[i]); if (st[i]) others.push(st[i]); }
    // spread reels/stills evenly between productions, starting on a production
    const items = [], total = yt.length + others.length;
    for (let i = 0, a = 0, b = 0; i < total; i++) {
      const wantOther = b < others.length && (a >= yt.length || (b + 1) / (others.length + 1) <= (i + 1) / (total + 1) && i > 0 && items[i - 1].k === 'yt');
      items.push(wantOther ? others[b++] : yt[a++]);
    }
    const parts = [`${yt.length} productions`];
    if (ig.length) parts.push(`${ig.length} reels`);
    if (st.length) parts.push(`${st.length} on-set stills`);
    $('#showcase-count').innerHTML = `${parts.join(' · ')}<span class="sc-hint"> · hover to preview, click to watch</span>`;
    const tile = (it, clone) => {
      const hid = clone ? ' aria-hidden="true" tabindex="-1"' : '';
      if (it.k === 'yt') {
        const w = it.w;
        return `<li class="sc sc--wide"${clone ? ' aria-hidden="true"' : ''}>
          <button type="button" class="sc__btn" data-play="${esc(w.id)}" data-ytp="${esc(w.youtubeId)}" data-prev="${esc(w.preview || '')}"${hid} aria-label="Watch ${esc(w.artist)} — ${esc(w.title)}">
            <img src="${esc(ytThumb(w))}" data-yt="${esc(w.youtubeId)}" alt="" loading="lazy" decoding="async">
            <span class="sc__fallback" aria-hidden="true"><strong>${esc(w.title)}</strong></span>
            <span class="sc__meta"><span class="sc__tag">${esc(w.category || 'YouTube')}</span><b>${esc(w.title)}</b><span>${esc(w.artist)}</span></span>
            <span class="sc__play" aria-hidden="true">${PLAY}</span>
          </button></li>`;
      }
      if (it.k === 'st') {
        const x = it.x, g = G0[it.gi] || {};
        return `<li class="sc sc--${x.shape === 'tall' ? 'tall' : 'wide'} sc--still"${clone ? ' aria-hidden="true"' : ''}>
          <button type="button" class="sc__btn has-img" ${it.gi >= 0 ? `data-shot="${it.gi}"` : ''}${hid} aria-label="View photo: ${esc(x.kind)} — ${esc(x.title)}">
            <img src="${esc(x.src)}-800.webp" alt="" loading="lazy" decoding="async">
            <span class="sc__meta"><span class="sc__tag"><span class="sc__bts">Behind the scenes · </span>${esc(x.kind)}</span><b>${esc(x.title)}</b></span>
            <span class="sc__play sc__play--photo" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg></span>
          </button></li>`;
      }
      const r = it.r, label = r.title || `Reel ${pad(it.n)}`;
      return `<li class="sc sc--tall"${clone ? ' aria-hidden="true"' : ''}>
        <button type="button" class="sc__btn" data-reel="${esc(r.id)}" data-prev="${esc(r.preview || '')}"${hid} aria-label="Watch Instagram reel: ${esc(label)}">
          <img src="${esc(r.poster || '')}" alt="" loading="lazy" decoding="async">
          <span class="sc__fallback sc__fallback--ig" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1"/></svg><strong>Reel ${pad(it.n)}</strong><small>@${esc((S.contact || {}).instagramHandle || 'shotbyishan')}</small></span>
          <span class="sc__meta"><span class="sc__tag">Instagram reel</span><b>${esc(label)}</b></span>
          <span class="sc__play" aria-hidden="true">${PLAY}</span>
        </button></li>`;
    };
    // two copies → seamless loop; the second copy is hidden from assistive tech
    track.innerHTML = items.map(it => tile(it, false)).join('') + items.map(it => tile(it, true)).join('');

    // thumbnails: YouTube from YouTube; Instagram from your own local frame grabs (webp → jpg → typographic card)
    track.querySelectorAll('img').forEach(im => {
      const btn = im.closest('.sc__btn');
      {
        im.addEventListener('error', () => {
          if (im.dataset.yt && !im.dataset.tried) { im.dataset.tried = 1; im.src = `https://i.ytimg.com/vi/${im.dataset.yt}/hqdefault.jpg`; }
          else btn.classList.add('is-fallback');
        });
        im.addEventListener('load', () => { if (im.naturalWidth <= 120) btn.classList.add('is-fallback'); else btn.classList.add('has-img'); });
      }
    });

    // motion: continuous drift on a native scroller (so swipe, trackpad and keys all work)
    let paused = false, userPause = false, hover = false, visible = true, holdUntil = 0, last = 0, acc = 0;
    const speed = 38; // px per second
    const half = () => track.scrollWidth / 2;
    const wrap = () => { const h = half(); if (vp.scrollLeft >= h) vp.scrollLeft -= h; else if (vp.scrollLeft <= 0) vp.scrollLeft += h; };
    const step = t => {
      const dt = last ? Math.min(t - last, 64) : 0; last = t;
      if (!reduced && !userPause && !hover && visible && !document.hidden && performance.now() > holdUntil) {
        acc += speed * dt / 1000;
        if (acc >= 1) { const px = Math.floor(acc); acc -= px; vp.scrollLeft += px; wrap(); }
      }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(t => { vp.scrollLeft = 1; requestAnimationFrame(step); });
    const hold = (ms = 3500) => { holdUntil = performance.now() + ms; };
    ['pointerdown', 'wheel', 'touchstart'].forEach(ev => vp.addEventListener(ev, () => hold(), { passive: true }));
    vp.addEventListener('mouseenter', () => { hover = true; });
    vp.addEventListener('mouseleave', () => { hover = false; });
    vp.addEventListener('focusin', () => { hover = true; });
    vp.addEventListener('focusout', () => { hover = false; });
    const jump = dir => { hold(5000); wrap(); if (dir < 0 && vp.scrollLeft < vp.clientWidth) vp.scrollLeft += half(); vp.scrollBy({ left: dir * vp.clientWidth * 0.75, behavior: reduced ? 'auto' : 'smooth' }); };
    $('#sc-prev').addEventListener('click', () => jump(-1));
    $('#sc-next').addEventListener('click', () => jump(1));
    vp.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); jump(e.key === 'ArrowRight' ? 1 : -1); } });
    const tg = $('#sc-toggle');
    const setUserPause = v => { userPause = v; tg.setAttribute('aria-pressed', String(v)); tg.setAttribute('aria-label', v ? 'Play showcase' : 'Pause showcase'); box.classList.toggle('is-paused', v); };
    tg.addEventListener('click', () => setUserPause(!userPause));
    if (reduced) setUserPause(true);
    if ('IntersectionObserver' in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(vp);

    // hover preview: one muted clip at a time, only on devices with a mouse
    if (matchMedia('(hover: hover) and (pointer: fine)').matches && !reduced) {
      let timer = 0, live = null;
      const stop = () => { clearTimeout(timer); if (live) { live.querySelector('.sc__live')?.remove(); live.classList.remove('is-live'); live = null; } };
      track.addEventListener('mouseover', e => {
        const b = e.target.closest('.sc__btn'); if (!b || b === live) return;
        stop();
        const src = b.dataset.prev, id = b.dataset.ytp;
        if (!src && !id) return;
        timer = setTimeout(() => {
          const holder = document.createElement('span'); holder.className = 'sc__live'; holder.setAttribute('aria-hidden', 'true');
          if (src) holder.innerHTML = `<video src="${esc(src)}" muted autoplay loop playsinline></video>`;
          else if (location.protocol !== 'file:') holder.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&mute=1&controls=0&loop=1&playlist=${encodeURIComponent(id)}&playsinline=1&modestbranding=1&rel=0&iv_load_policy=3&disablekb=1&start=20" allow="autoplay; encrypted-media" tabindex="-1" title=""></iframe>`;
          else return;
          b.appendChild(holder); live = b;
          setTimeout(() => b.classList.add('is-live'), 700); // let the player start before fading in
        }, 550);
      });
      track.addEventListener('mouseout', e => { const b = e.target.closest('.sc__btn'); if (b && !b.contains(e.relatedTarget)) stop(); });
      vp.addEventListener('mouseleave', stop);
    }
  }

  /* ---------- social content: all reels as a 9:16 gallery (covers are the reels' own, stored locally) */
  {
    const accts = [...new Set(reels.map(r => r.account).filter(Boolean))];
    $('#social-lede').innerHTML = `${reels.length} reels shot and edited for ${accts.map(a => `<a href="https://www.instagram.com/${esc(a)}/" target="_blank" rel="noopener">@${esc(a)}</a>`).join(', ') || 'Instagram'} (ClashTV / Clash Basketball): streetball coverage, player spotlights, league promos and event recaps. Tap a reel to preview it, or open the original post on Instagram.`;
    $('#ig-grid').innerHTML = reels.map((r, i) => {
      const label = r.title || `Reel ${pad(i + 1)}`;
      return `<li class="ig__item rv">
        <button type="button" class="ig__btn" data-reel="${esc(r.id)}" aria-label="Preview reel: ${esc(label)}">
          ${r.poster ? `<img class="ig__bg" src="${esc(r.poster)}" alt="" loading="lazy" decoding="async" aria-hidden="true"><img class="ig__img" src="${esc(r.poster)}" alt="" loading="lazy" decoding="async">` : ''}
          <span class="ig__play" aria-hidden="true">${PLAY}</span>
          <span class="ig__meta"><span class="ig__date">${[r.credit, r.date].filter(Boolean).map(esc).join(' · ')}</span><b>${esc(label)}</b></span>
        </button>
        <a class="ig__ext" href="${igUrl(r.id)}" target="_blank" rel="noopener" aria-label="Open on Instagram: ${esc(label)}">Instagram ↗</a>
      </li>`;
    }).join('');
    $('#ig-grid').querySelectorAll('.ig__img').forEach(im => im.addEventListener('error', () => im.closest('.ig__btn').classList.add('is-fallback')));
  }

  /* ---------- film & narrative: featured film (inline, sound on demand) + clip gallery */
  const F = S.film || null;
  const ratioCls = r => r === '9:16' ? 'v916' : r === '1:1' ? 'v11' : 'v16';
  const filmById = {};
  if (F) {
    const fe = F.featured; filmById[fe.id] = fe; (F.clips || []).forEach(c => { filmById[c.id] = c; });
    $('#feature-kind').textContent = fe.kind || 'Featured film';
    $('#feature-title').textContent = fe.title;
    $('#feature-project').textContent = [F.project, F.role].filter(Boolean).join(' · ');
    $('#feature-credits').innerHTML = (F.onScreenCredits || []).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
    const fm = $('#feature-media');
    fm.innerHTML = `<button type="button" class="feature__poster ${ratioCls(fe.ratio)}" aria-label="Play ${esc(fe.title)} with sound">
        <img src="${esc(fe.poster)}" alt="" decoding="async" fetchpriority="high">
        <span class="feature__play"><b>${PLAY}</b><span>Play film${fe.duration ? ` · ${esc(fe.duration)}` : ''}</span></span>
      </button>`;
    fm.querySelector('button').addEventListener('click', () => {
      fm.innerHTML = `<div class="${ratioCls(fe.ratio)}"><video src="${esc(fe.src)}" poster="${esc(fe.poster)}" controls autoplay playsinline preload="auto"></video></div>`;
      fm.querySelector('video').focus();
    });
    $('#film-lede').textContent = `Film trailers, behind-the-scenes and commercial entertainment work. Film credits shown are those that appear on screen. Clips load only when played.`;
    const COM = S.commercial || [];
    COM.forEach(g => (g.clips || []).forEach(c => { filmById[c.id] = c; }));
    const fcard = c => {
      const [a, b] = (c.ratio || '16:9').split(':').map(Number), q = (a / b).toFixed(3);
      return `<button type="button" class="fcard rv" data-film="${esc(c.id)}" style="--q:${q}" aria-label="Play ${esc(c.title)}">
        <img src="${esc(c.poster)}" alt="" loading="lazy" decoding="async">
        <span class="fcard__meta"><span class="fcard__kind">${esc(c.kind || '')}${c.duration ? ' · ' + esc(c.duration) : ''}</span><b>${esc(c.title)}</b></span>
        <span class="sc__play" aria-hidden="true">${PLAY}</span>
      </button>`;
    };
    const group = (title, role, note, clips) => `<div class="fgroup">
        <header class="fgroup__head"><h3>${esc(title)}</h3>${role ? `<p class="fgroup__role">${esc(role)}</p>` : ''}${note ? `<p class="fgroup__note">${esc(note)}</p>` : ''}</header>
        <div class="fgrid">${clips.map(fcard).join('')}</div></div>`;
    $('#film-grid').innerHTML = group(F.project, F.role, '', F.clips || []) +
      COM.map(g => group(g.project, g.role, g.context, g.clips || [])).join('');
  } else { $('#featured-film')?.remove(); $('#film')?.remove(); }

  /* ---------- full archive: every submitted link is preserved here */
  const extra = S.extraVideos || [];
  const total = work.length + extra.length;
  $('#archive-count').textContent = `${total} videos`;
  const row = (n, title, sub, actions) => `<li><span class="n">${pad(n)}</span><span class="t"><b>${title}</b><span>${sub}</span></span><span class="act">${actions}</span></li>`;
  const ytRows = work.map((w, i) => row(i + 1, `${esc(w.artist)} — ${esc(w.title)}`, `YouTube${w.role ? ' · ' + esc(w.role) : ''}`,
    `<button class="chip" type="button" data-play="${esc(w.id)}">Play</button><a class="chip chip--sec" href="${ytUrl(w.youtubeId)}" target="_blank" rel="noopener">YouTube ↗</a>`));
  const exRows = extra.map((x, i) => row(i + 1, esc(x.title || 'Video'), `${esc(x.category || 'Video')}${x.role ? ' · ' + esc(x.role) : ''}`,
    `<a class="chip" href="${esc(x.url)}" target="_blank" rel="noopener">Watch ↗</a>`));
  $('#archive').innerHTML =
    `<h4>YouTube — ${work.length}</h4><ul class="alist">${ytRows.join('')}</ul>` +
    (extra.length ? `<h4>Additional work — ${extra.length}</h4><ul class="alist">${exRows.join('')}</ul>` : '');
  const at = $('#archive-toggle'), ab = $('#archive');
  at.addEventListener('click', () => { const o = at.getAttribute('aria-expanded') === 'true'; at.setAttribute('aria-expanded', String(!o)); ab.hidden = o; });

  /* ---------- experience + capabilities */
  $('#roles').innerHTML = (S.experience || []).map(x => `
    <li class="role rv${x.lead === true ? ' role--lead' : x.lead ? ' role--lead2' : ''}">
      <span class="role__kind">${esc(x.kind)}</span>
      <div>
        <h3 class="role__h">${esc(x.role)}</h3>
        <p class="role__org">${esc(x.org)}</p>
        <ul>${(x.points || []).map(p => `<li>${esc(p)}</li>`).join('')}</ul>
      </div>
    </li>`).join('');
  $('#caps').innerHTML = (S.capabilities || []).map(c => `
    <div class="rv"><h4>${esc(c.group)}</h4><ul>${c.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('');

  /* ---------- credits: employment / production / artists kept distinct */
  const C = S.credits || {};
  const crList = a => `<ul class="cr">${(a || []).map(c => `<li><b>${esc(c.name)}</b><span>${esc(c.detail)}</span></li>`).join('')}</ul>`;
  $('#credits-body').innerHTML = `
    <div class="rv"><h3>Employment &amp; leadership</h3>${crList(C.employment)}</div>
    <div class="rv"><h3>Production credits</h3>${crList(C.production)}</div>
    <div class="rv"><h3>${esc(C.artistsTitle || 'Artists & collaborators')}</h3>${(C.executives || []).length ? crList(C.executives) : ''}<p class="names">${(C.artists || []).map(a => `<span>${esc(a)}</span>`).join('<i aria-hidden="true">/</i> ')}</p></div>`;
  $('#credits-note').textContent = C.note || '';

  /* ---------- gallery */
  const G = S.gallery || [];
  $('#gallery').innerHTML = G.map((g, i) => `
    <figure class="shot rv">
      <button type="button" data-shot="${i}" aria-label="${g.video ? 'Play' : 'Enlarge'}: ${esc(g.caption)}">
        ${g.video
          ? `<video class="shot__vid" src="${esc(g.video)}" poster="${esc(g.src)}-800.webp" width="${+g.w || ''}" height="${+g.h || ''}" muted loop playsinline preload="none" aria-label="${esc(g.alt)}"></video>`
          : img(g.src, g.alt, '(max-width:600px) 50vw, (max-width:1020px) 50vw, 400px').replace('<img ', `<img width="${+g.w || ''}" height="${+g.h || ''}" `)}
      </button>
      <figcaption>${esc(g.caption)}</figcaption>
    </figure>`).join('');

  if ('IntersectionObserver' in window && !reduced) {
    const vio = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }), { threshold: .35 });
    document.querySelectorAll('.shot__vid').forEach(v => vio.observe(v));
  }

  /* ---------- about */
  if (S.aboutImage) $('#about-img').innerHTML = img(S.aboutImage.src, S.aboutImage.alt, '(max-width:900px) 100vw, 50vw');
  $('#bio').innerHTML = (S.bio || []).map(p => `<p>${esc(p)}</p>`).join('');
  const K = S.contact || {};
  if (K.legalName) { const n = $('#about-name'); n.textContent = K.legalName; n.hidden = false; }

  /* ---------- contact (unfilled items stay hidden) */
  const av = $('#availability'); if (K.availability) av.textContent = K.availability; else av.remove();
  const links = [];
  if (K.email) links.push(`<a class="btn btn--accent" href="mailto:${esc(K.email)}">Email</a><span class="contact__addr">${esc(K.email)}</span>`);
  if (K.instagramUrl) links.push(`<a class="btn${K.email ? '' : ' btn--accent'}" href="${esc(K.instagramUrl)}" target="_blank" rel="noopener">Instagram · @${esc(K.instagramHandle)}</a>`);
  if (K.resumeUrl) links.push(`<a class="btn" href="${esc(K.resumeUrl)}" target="_blank" rel="noopener">Download résumé</a>`);
  if (K.youtubeUrl) links.push(`<a class="btn" href="${esc(K.youtubeUrl)}" target="_blank" rel="noopener">YouTube</a>`);
  if (K.phone) links.push(`<span class="contact__addr">${esc(K.phone)}</span>`);
  $('#contact-links').innerHTML = links.join('');

  /* ---------- hero: featured film + optional background loop */
  const H = S.hero || {};
  const hf = byId[H.featuredId] || featured[0];
  const heroFilm = S.film && S.film.featured;
  if (heroFilm) $('#hero-play-label').textContent = heroFilm.title;
  else if (hf) $('#hero-play-label').textContent = `${hf.artist} — “${hf.title}”`;
  else $('#hero-play').remove();
  if (H.backgroundVideo && !reduced) {
    const v = document.createElement('video');
    Object.assign(v, { muted: true, loop: true, autoplay: true, playsInline: true, poster: `${H.image}-1600.webp` });
    v.setAttribute('muted', ''); v.setAttribute('aria-hidden', 'true'); v.src = H.backgroundVideo;
    v.addEventListener('canplay', () => $('#hero-media picture')?.remove(), { once: true });
    $('#hero-media').appendChild(v);
  }

  /* ---------- viewer (video player + photo lightbox) */
  const dlg = $('#viewer'), stage = $('#viewer-stage'), vt = $('#viewer-title'), ext = $('#viewer-ext');
  const prev = $('#viewer-prev'), next = $('#viewer-next');
  let opener = null, shotIdx = -1;
  const open = () => { opener = document.activeElement; if (!dlg.open) dlg.showModal(); };
  const setNav = on => { prev.hidden = next.hidden = !on; };
  const playYT = w => {
    if (location.protocol === 'file:') { window.open(ytUrl(w.youtubeId), '_blank', 'noopener'); return; }
    vt.textContent = `${w.artist} — ${w.title}`;
    stage.innerHTML = `<div class="v16"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(w.youtubeId)}?autoplay=1&rel=0&playsinline=1&modestbranding=1" title="${esc(w.artist)} — ${esc(w.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`;
    ext.href = ytUrl(w.youtubeId); ext.textContent = 'Open on YouTube ↗'; ext.hidden = false; setNav(false); shotIdx = -1; open();
  };
  const playFilm = c => {
    vt.textContent = c.title;
    stage.innerHTML = `<div class="${ratioCls(c.ratio)}"><video src="${esc(c.src)}" poster="${esc(c.poster)}" controls autoplay playsinline preload="auto"></video></div>`;
    ext.hidden = true; setNav(false); shotIdx = -1; open();
  };
  const playIG = id => {
    const n = reels.findIndex(r => r.id === id), r = reels[n] || {};
    vt.textContent = r.title || `Instagram reel ${pad(n + 1)}`;
    stage.innerHTML = `<div class="v916 v916--ig"><iframe src="https://www.instagram.com/reel/${encodeURIComponent(id)}/embed/" title="Instagram reel by @${esc(r.account || 'shotbyishan')}" allow="encrypted-media; picture-in-picture" scrolling="no"></iframe></div>`;
    ext.href = igUrl(id); ext.textContent = 'Open on Instagram ↗'; ext.hidden = false; setNav(false); shotIdx = -1; open();
  };
  const showShot = i => {
    shotIdx = (i + G.length) % G.length; const g = G[shotIdx];
    vt.textContent = `${g.caption}  ·  ${shotIdx + 1} / ${G.length}`;
    stage.innerHTML = g.video
      ? `<div class="v916"><video src="${esc(g.video)}" poster="${esc(g.src)}-1600.webp" controls autoplay muted loop playsinline aria-label="${esc(g.alt)}"></video></div>`
      : `<img src="${esc(g.src)}-1600.webp" alt="${esc(g.alt)}">`;
    ext.hidden = true; setNav(true); open();
  };
  const close = () => dlg.open && dlg.close();
  dlg.addEventListener('close', () => { if (dlg.open) return; stage.innerHTML = ''; shotIdx = -1; opener?.focus?.(); });
  dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
  $('#viewer-close').addEventListener('click', close);
  prev.addEventListener('click', () => showShot(shotIdx - 1));
  next.addEventListener('click', () => showShot(shotIdx + 1));
  dlg.addEventListener('keydown', e => {
    if (shotIdx < 0) return;
    if (e.key === 'ArrowLeft') showShot(shotIdx - 1);
    if (e.key === 'ArrowRight') showShot(shotIdx + 1);
  });
  document.addEventListener('click', e => {
    const p = e.target.closest('[data-play]'); if (p && byId[p.dataset.play]) return playYT(byId[p.dataset.play]);
    const r = e.target.closest('[data-reel]'); if (r) return playIG(r.dataset.reel);
    const fl = e.target.closest('[data-film]'); if (fl && filmById[fl.dataset.film]) return playFilm(filmById[fl.dataset.film]);
    const s = e.target.closest('[data-shot]'); if (s) return showShot(+s.dataset.shot);
  });
  $('#hero-play')?.addEventListener('click', () => heroFilm ? playFilm(heroFilm) : hf && playYT(hf));

  /* ---------- nav: solid on scroll, mobile menu, current section */
  const nav = $('.nav'), tog = $('.nav__toggle'), menu = $('#nav-links');
  const setMenu = o => { tog.setAttribute('aria-expanded', String(o)); menu.classList.toggle('is-open', o); nav.classList.toggle('menu-open', o); };
  tog.addEventListener('click', () => setMenu(tog.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('is-open')) { setMenu(false); tog.focus(); } });
  const onScroll = () => nav.classList.toggle('is-solid', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  if ('IntersectionObserver' in window) {
    const navLinks = [...menu.querySelectorAll('a[href^="#"]')];
    const spyIO = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      navLinks.forEach(a => a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(s => spyIO.observe(s));

    /* subtle scroll reveal */
    const revealIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.rv').forEach(el => reduced ? el.classList.add('in') : revealIO.observe(el));
  } else document.querySelectorAll('.rv').forEach(el => el.classList.add('in'));

  /* ---------- fit the wordmark to the column exactly, whatever font loaded */
  const fitEl = $('.hero__name .fit'), fitBox = $('.hero__name');
  const fit = () => {
    if (!fitEl) return;
    fitBox.style.fontSize = '';
    const max = parseFloat(getComputedStyle(fitBox).fontSize);
    const avail = fitBox.clientWidth, used = fitEl.getBoundingClientRect().width;
    if (used > 0) fitBox.style.fontSize = Math.min(max * 1.6, max * (avail / used)).toFixed(2) + 'px';
  };
  fit(); document.fonts?.ready.then(fit);
  let fitT; addEventListener('resize', () => { clearTimeout(fitT); fitT = setTimeout(fit, 120); });

  $('#year').textContent = new Date().getFullYear();
  }
}
