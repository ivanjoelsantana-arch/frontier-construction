// builder.mjs — photo-led contractor spine (style 'P').
// Loader · hero (pinned zoom-out) · project ticker · pain · standard · red band · horizontal work pan ·
// services (hover previews) · process (sticky scrollytelling) · objections + real reviews · review carousel ·
// offer form · footer (aurora + floating particles). Styles: builder.css, behaviour: builder.js.

const F_POINTS = '32.93,23.2 60.78,23.2 76.2,35.93 46.56,35.93 46.56,48.8 67.51,48.8 67.51,61.98 46.56,61.98 46.56,81.89 32.93,70.51';
const fmark = (cls = 'fmark') => `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100"/><polygon points="${F_POINTS}"/></svg>`;
const star = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6L10 15l-5.4 3 1.2-6L1.3 7.8l6.1-.7z"/></svg>';
const stars = (n = 5) => `<span class="stars" aria-label="${n} out of 5 stars">${star.repeat(n)}</span>`;
const arrow = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M1 7h11M8 3l4 4-4 4" stroke="currentColor" stroke-width="1.6"/></svg>';
const initials = (n) => n.split(' ').map((p) => p[0]).join('').slice(0, 2);
const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&rsquo;/g, "'").replace(/&middot;/g, '·').replace(/&amp;/g, '&');
const tall = (k) => ['w-envirotech', 'w-sandpiper'].includes(k);

export const page = (c) => {
  const b = c.biz, R = Object.fromEntries(c.reviews.map((r) => [r.id, r]));
  const MAPQ = `${b.name.replace(/\.$/, '')}, ${b.street}, ${b.city}, ${b.region} ${b.postal}`;
  const img = (k, extra = '') => `<img src="assets/${k}.jpg" alt="${c.images[k]?.alt || ''}" decoding="async" ${extra}>`;
  const srcLabel = (r) => (r.source === 'Facebook' ? 'Facebook recommendation' : 'Google review');

  const jsonld = {
    '@context': 'https://schema.org', '@type': 'GeneralContractor', name: b.name, url: c.siteUrl,
    telephone: b.phone, email: b.email, image: `${c.siteUrl}/assets/hero.jpg`,
    address: { '@type': 'PostalAddress', streetAddress: b.street, addressLocality: b.city, addressRegion: b.region, postalCode: b.postal, addressCountry: 'CA' },
    geo: { '@type': 'GeoCoordinates', latitude: b.geo.lat, longitude: b.geo.lng },
    areaServed: 'Southern Manitoba', sameAs: [b.facebook, b.instagram],
  };

  return `<!DOCTYPE html><html lang="en" class="is-loading"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<title>Frontier Construction | ${c.concept}</title>
<meta name="description" content="${c.description}">
<meta name="theme-color" content="#171514">
<meta property="og:title" content="Frontier Construction | Build it right. The first time.">
<meta property="og:description" content="${c.description}">
<meta property="og:image" content="assets/hero.jpg"><meta property="og:type" content="website">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="preload" as="image" href="assets/hero.jpg" fetchpriority="high">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${c.fontHref}" rel="stylesheet"><link href="${c.logoFontHref}" rel="stylesheet">
<link rel="stylesheet" href="_shared/premium2.css">
<link rel="stylesheet" href="site.css">
<style>:root{--bg:${c.bg};--bg2:${c.bg2};--ink:${c.ink};--muted:${c.muted};--dim:${c.dim};--paper:${c.paper};--paperInk:${c.paperInk};--accent:${c.accent}}</style>
<script type="application/ld+json">${JSON.stringify(jsonld)}</script>
<script>history.scrollRestoration='manual';
/* touch devices (iPad, phones): native scrolling + compositor-only animations. iPadOS reports a Mac UA, so check touch points too. */
if(matchMedia('(hover:none)').matches||(navigator.maxTouchPoints>1&&/Macintosh|iPad|iPhone|Android/.test(navigator.userAgent)))document.documentElement.classList.add('touch');</script>
</head><body>

<!-- LOADER: blueprint guides, the F drawn in line, red poured in, then the overhead door rolls up -->
<div id="loader" aria-hidden="true">
  <div class="slats">${'<div class="slat"></div>'.repeat(7)}</div>
  <div class="grid"></div><div class="guide h"></div><div class="guide v"></div>
  <div class="stage">
    <div class="mk"><svg viewBox="-14 -14 128 128">
      <path class="dim" d="M0 -8 H100 M0 -11 V-5 M100 -11 V-5 M-8 0 V100 M-11 0 H-5 M-11 100 H-5"/>
      <text class="dimt" x="50" y="-10" text-anchor="middle">40&#8242;-0&#8243;</text>
      <text class="dimt" x="-10" y="52" text-anchor="middle" transform="rotate(-90 -10 50)">40&#8242;-0&#8243;</text>
      <rect class="sq-fill" width="100" height="100"/>
      <rect class="sq-line" x="0" y="0" width="100" height="100"/>
      <polygon class="f-fill" points="${F_POINTS}"/>
      <polygon class="f-line" points="${F_POINTS}"/>
    </svg></div>
    <div class="wd"><b>${[...'FRONTIER'].map((ch, i) => `<span style="animation-delay:${(1.55 + i * 0.05).toFixed(2)}s">${ch}</span>`).join('')}</b><i>CONSTRUCTION LTD</i></div>
  </div>
  <div class="count"><div class="num"><span id="ldNum">000</span></div><div class="rule"><span id="ldBar"></span></div></div>
  <div class="meta l">49.1856&deg; N &middot; 97.9018&deg; W</div>
  <div class="meta r">${b.street} &middot; ${b.city}, ${b.region}</div>
</div>

<nav id="nav">
  <a class="brand" href="#top" aria-label="Frontier Construction home">${fmark()}<span class="bw"><b>${c.wm}</b><i>${c.sub}</i></span></a>
  <div class="links"><a href="#questions">Questions</a><a href="#work">Work</a><a href="#process">Process</a><a href="#reviews">Reviews</a></div>
  <div class="act"><a class="tel" href="tel:${b.tel}">${b.phone}</a><a class="btn btn-red" href="#quote" data-magnetic>Get a quote</a></div>
</nav>

<main>
<!-- HERO -->
<div class="hero-wrap" id="heroWrap"><section class="hero" id="top">
  <div class="hero-media" id="heroMedia"><div class="hero-zoom">${img('hero', 'fetchpriority="high"')}</div></div>
  <div class="hero-shade"></div>
  <div class="hero-in" id="heroIn"><div class="wrap">
    <div class="eye rise">${c.hero.eye}</div>
    <h1 class="h1">${c.hero.h1.split('<br>').map((l) => `<span class="ln"><span>${l}</span></span>`).join('')}</h1>
    <p class="lede rise d1">${c.hero.lede}</p>
    <div class="ctas rise d2"><a class="btn btn-red" href="#quote" data-magnetic>${c.hero.cta}<span class="ar">${arrow}</span></a><a class="btn btn-ghost" href="tel:${b.tel}">Call Jon &middot; ${b.phone}</a></div>
  </div></div>
  <div class="hero-foot rise d4"><div class="wrap">
    <a class="rating" href="${b.googleReviews}" target="_blank" rel="noopener">${stars()}<span>${b.googleRating} on Google</span></a>
    <span class="scrollcue"><i></i>Scroll</span>
    <span>Wood or steel &middot; Labour-only or turnkey</span>
  </div></div>
</section></div>

<div class="ticker" aria-label="Recent clients and projects"><div class="ticker-k">Built for</div>
  <div class="ticker-track">${[0, 1].map(() => c.ticker.map((t) => `<span>${t}</span>`).join('')).join('')}</div>
</div>

<!-- PAIN -->
<section class="sec pain"><div class="mesh"></div><div class="wrap">
  <div class="k" data-reveal>${c.pain.k}</div>
  <h2 class="statement" id="statement">${c.pain.statement}</h2>
  <div class="pain-lines">${c.pain.lines.map((l) => `<p data-reveal>${l}</p>`).join('')}</div>
  <p class="turn" data-reveal>${c.pain.turn}</p>
</div></section>

<!-- OBJECTIONS -->
<section class="sec obj" id="questions"><div class="wrap">
  <div class="obj-top"><div><div class="k" data-reveal>${c.objections.k}</div><h2 class="h2" data-split>${c.objections.h}</h2></div><p class="lead" data-reveal>${c.objections.intro}</p></div>
  <div class="qas">${c.objections.items.map((o, i) => `
    <div class="qa open" data-reveal>
      <button class="qa-q" aria-expanded="true" aria-controls="qa${i}"><span class="n">Q.0${i + 1}</span><h3>&ldquo;${o.q}&rdquo;</h3><span class="pm" aria-hidden="true"></span></button>
      <div class="qa-a" id="qa${i}" role="region"><div class="qa-in"><div class="qa-body">
        <p class="ans">${o.a}</p>
        <div class="proof"><span class="pk">From someone who had the same worry</span>${o.proof.slice(0, 2).map((p) => { const r = R[p.r]; return `
          <figure class="pq"><blockquote>&ldquo;${p.quote}&rdquo;</blockquote><figcaption>${r.name}<span class="src">${srcLabel(r)}</span>${stars(r.stars)}${p.note ? `<span class="note">${p.note}</span>` : ''}</figcaption></figure>`; }).join('')}
        </div>
      </div></div></div>
    </div>`).join('')}
  </div>
</div></section>

<!-- STANDARD -->
<section class="sec" id="standard"><div class="wrap std">
  <div class="std-head">
    <div class="k" data-reveal>${c.standard.k}</div>
    <h2 class="h2" data-split>${c.standard.h}</h2>
    <p class="std-note" data-reveal>${c.standard.note}</p>
  </div>
  <div class="std-rows">${c.standard.rows.map((r, i) => `
    <div class="std-row" data-reveal><span class="n">0${i + 1}</span><span class="usual">The usual: <span>${r.usual}</span></span><h3>${r.h}</h3><p>${r.p}</p></div>`).join('')}
  </div>
</div></section>

<section class="band" aria-label="Call to action"><svg class="fx" viewBox="0 0 100 100" aria-hidden="true"><polygon points="${F_POINTS}"/></svg><div class="wrap">
  <h3 data-reveal>Got a build in mind?<br><em>Let&rsquo;s talk it through.</em></h3>
  <div class="bact" data-reveal><a class="btn btn-dark" href="#quote" data-magnetic>Get your build quote<span class="ar">${arrow}</span></a><a class="tl" href="tel:${b.tel}">${b.phone}</a></div>
</div></section>

<!-- WORK: horizontal pan -->
<section class="sec" id="work" style="padding-bottom:calc(var(--sec) * .7)">
  <div class="wrap work-head">
    <div><div class="k" data-reveal>${c.work.k}</div><h2 class="h2" data-split>${c.work.h}</h2></div>
    <div class="hint" data-reveal><span><span class="h-d">Scroll</span><span class="h-t">Swipe</span> to explore</span>${arrow}</div>
  </div>
  <div class="hpin" id="hpin"><div class="htrack" id="htrack">
    ${c.work.items.map((w, i) => `<figure class="wp ${tall(w.img) ? 'tall' : 'wide'}"><div class="ph">${img(w.img, 'loading="lazy"')}</div>
      <figcaption><span class="ix">0${i + 1}</span><span class="nm">${w.name}</span><span class="ty">${w.type}</span><span class="ds">${w.p}</span></figcaption></figure>`).join('\n    ')}
    <figure class="wp end"><div class="ph"><h3>Your project.<br><em>Next.</em></h3><p>Shop, home, office or something we haven&rsquo;t built yet. Tell us about it.</p><a class="btn btn-red" href="#quote" data-magnetic>Start my quote<span class="ar">${arrow}</span></a></div></figure>
  </div><div class="hprog"><span id="hprog"></span></div></div>
</section>

<!-- SERVICES -->
<section class="sec" id="services" style="padding-top:calc(var(--sec) * .6)"><div class="wrap">
  <div class="svc-top"><div><div class="k" data-reveal>${c.services.k}</div><h2 class="h2" data-split>${c.services.h}</h2></div><p class="lead" data-reveal>${c.services.note}</p></div>
  <ul class="svc-list" id="svcList">${c.services.items.map((s, i) => `
    <li class="svc-row" data-i="${i}" data-reveal><span class="n">0${i + 1}</span><span class="th">${img(s.img, 'loading="lazy"')}</span><h3>${s.h}</h3><p>${s.p}</p><span class="go">${arrow}</span></li>`).join('')}
  </ul>
</div>
<div class="svc-prev" id="svcPrev" aria-hidden="true">${c.services.items.map((s) => img(s.img, 'loading="lazy"')).join('')}</div>
</section>

<!-- PROCESS -->
<section class="sec" id="process" style="padding-top:calc(var(--sec) * .6)"><div class="wrap">
  <div class="proc-head"><div class="k" data-reveal>${c.process.k}</div><h2 class="h2" data-split>${c.process.h}</h2></div>
  <div class="proc">
    <div class="proc-media" id="procMedia">${c.process.steps.map((s, i) => img(s.img, `loading="lazy" class="${i === 0 ? 'on' : ''}"`)).join('')}<span class="stepno" id="stepNo">STEP 01 / 0${c.process.steps.length}</span></div>
    <div class="proc-steps" id="procSteps"><span class="proc-line" id="procLine"></span>${c.process.steps.map((s, i) => `
      <div class="step${i === 0 ? ' on' : ''}"><span class="sn">STEP 0${i + 1}</span><h3>${s.h}</h3><p>${s.p}</p></div>`).join('')}
    </div>
  </div>
</div></section>

<!-- REVIEWS -->
<section class="sec" id="reviews"><div class="mesh"></div><div class="wrap">
  <div class="rv-top">
    <div><div class="k" data-reveal>Reviews</div><h2 class="h2" data-split>Don&rsquo;t take our word for it. <em>Take theirs.</em></h2></div>
    <div class="rv-score" data-reveal><span class="big">${b.googleRating}</span><span class="meta">${stars()}<span>Google rating &middot; plus Facebook recommendations</span><a href="${b.googleReviews}" target="_blank" rel="noopener">Read them on Google</a></span></div>
  </div>
</div>
  <div class="rv-vp" id="rvVp" aria-roledescription="carousel" aria-label="Client reviews"><div class="rv-track" id="rvTrack">
    ${c.reviews.map((r) => `<article class="rv-card${plain(r.text).length < 140 ? ' short' : ''}"><div class="qm">&ldquo;</div><p class="tx">${r.text}</p>
      <div class="who"><span class="av">${initials(r.name)}</span><span><span class="nm">${r.name}</span><span class="sr2">${stars(r.stars)}${r.source}</span></span><span class="tag">${r.tag || ''}</span></div></article>`).join('\n    ')}
    <article class="rv-card ask"><h3>Built with<br><em>Frontier?</em></h3><p>We&rsquo;d love to hear how it went. Your review helps the next family find a builder they can trust.</p><a class="btn btn-dark" href="${b.googleReviews}" target="_blank" rel="noopener">Leave a review<span class="ar">${arrow}</span></a></article>
  </div></div>
  <div class="wrap"><div class="rv-ctl"><button id="rvPrev" aria-label="Previous review"><svg width="16" height="16" viewBox="0 0 14 14" fill="none"><path d="M13 7H2M6 3 2 7l4 4" stroke="currentColor" stroke-width="1.6"/></svg></button><button id="rvNext" aria-label="Next review">${arrow}</button><span class="rv-note">Drag to explore</span></div></div>
</section>

<!-- OFFER -->
<section class="sec offer" id="quote"><svg class="fx" viewBox="0 0 100 100" aria-hidden="true"><rect x=".2" y=".2" width="99.6" height="99.6"/><polygon points="${F_POINTS}"/></svg><div class="wrap offer-g">
  <div>
    <div class="k" data-reveal>${c.offer.k}</div>
    <h2 class="h2" data-split>${c.offer.h}</h2>
    <p class="lead" data-reveal style="margin-top:26px">${c.offer.p}</p>
    <ol class="next" data-reveal>${c.offer.next.map((n) => `<li>${n}</li>`).join('')}</ol>
    <p class="urgency" data-reveal>${c.offer.urgency}</p>
    <a class="bigtel" href="tel:${b.tel}" data-reveal><small>Prefer to talk? Call Jon</small><span>${b.phone}</span></a>
  </div>
  <form class="form" id="quoteForm" data-endpoint="${c.formEndpoint || ''}" data-email="${b.email}" novalidate data-reveal>
    <h3>Get your build quote</h3><p class="sub">Two minutes now saves a lot of back-and-forth later.</p>
    <div class="fg">
      <div class="fl"><label for="f-name">Name</label><input id="f-name" name="name" autocomplete="name" required></div>
      <div class="fl"><label for="f-phone">Phone</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" required></div>
      <div class="fl"><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email"></div>
      <div class="fl"><label for="f-town">Town</label><input id="f-town" name="town" autocomplete="address-level2" placeholder="Winkler, Morden, Altona..."></div>
      <div class="fl"><label for="f-type">Project</label><select id="f-type" name="project" required><option value="">Choose one</option>${c.offer.types.map((t) => `<option>${t}</option>`).join('')}</select></div>
      <div class="fl"><label for="f-time">Timing</label><select id="f-time" name="timing"><option value="">Choose one</option>${c.offer.timing.map((t) => `<option>${t}</option>`).join('')}</select></div>
      <div class="fl full"><label for="f-msg">Tell us about it</label><textarea id="f-msg" name="details" placeholder="Size, rough budget, anything you already know."></textarea></div>
    </div>
    <button class="btn btn-red" type="submit">${c.offer.button}<span class="ar">${arrow}</span></button>
    <p class="fine">Your details go straight to Jon. Nowhere else.</p>
    <div class="done" role="status" aria-live="polite"><div class="k">Received</div><h3>Thanks. We&rsquo;ll be in touch.</h3><p>Jon will reach out to talk about your project. Need us sooner? Call <a href="tel:${b.tel}">${b.phone}</a>.</p></div>
  </form>
</div></section>
<!-- VISIT: styled Google map -->
<section class="sec visit" id="visit"><div class="wrap">
  <div class="visit-top"><div><div class="k" data-reveal>Find us</div><h2 class="h2" data-split>Built here.<br><em>Based here.</em></h2></div><p class="lead" data-reveal>Our shop is on Adora Avenue in Winkler. Stop in, or have us come walk your site anywhere in Southern Manitoba.</p></div>
  <div class="map" id="map" data-reveal>
    <iframe title="Map showing Frontier Construction at ${b.street}, ${b.city}" src="https://maps.google.com/maps?q=${encodeURIComponent(MAPQ)}&amp;z=15&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" tabindex="-1"></iframe>
    <div class="map-tint" aria-hidden="true"></div>
    <div class="map-pin" aria-hidden="true"><span class="ring"></span><span class="ring r2"></span>${fmark('pinmark')}</div>
    <button class="map-unlock" type="button" id="mapUnlock"><span>Explore map</span></button>
    <div class="map-card">
      <span class="mk">Frontier HQ</span>
      <p class="ad">${b.street}<br>${b.city}, ${b.region} ${b.postal}</p>
      <p class="co">${b.geo.lat.toFixed(4)}&deg; N &middot; ${Math.abs(b.geo.lng).toFixed(4)}&deg; W</p>
      <a class="btn btn-red" href="https://www.google.com/maps/dir/?api=1&amp;destination=${encodeURIComponent(MAPQ)}" target="_blank" rel="noopener">Get directions<span class="ar">${arrow}</span></a>
    </div>
  </div>
</div></section>
</main>

<footer class="site"><div class="fpart" id="fpart"></div><div class="wrap">
  <div class="fbig" aria-hidden="true">${c.wm}</div>
  <div class="fcols">
    <div><a class="brand" href="#top">${fmark()}<span class="bw"><b>${c.wm}</b><i>${c.sub}</i></span></a><p class="tag">Build better.</p></div>
    <div><h4>Visit</h4><p>${b.street}</p><p>${b.city}, ${b.region} ${b.postal}</p><p style="color:var(--dim)">Serving Southern Manitoba</p></div>
    <div><h4>Talk</h4><a href="tel:${b.tel}">${b.phone}</a><a href="mailto:${b.email}">${b.email}</a><a href="#quote">Request a quote</a></div>
    <div><h4>Follow</h4><a href="${b.facebook}" target="_blank" rel="noopener">Facebook</a><a href="${b.instagram}" target="_blank" rel="noopener">Instagram</a><a href="${b.googleReviews}" target="_blank" rel="noopener">Google reviews</a></div>
  </div>
  <div class="fbot"><span>&copy; ${new Date().getFullYear()} ${b.name} All rights reserved.</span><span>Member, Winkler &amp; District Chamber of Commerce</span></div>
</div></footer>

<div class="mbar" id="mbar"><a class="c" href="tel:${b.tel}">Call Jon</a><a class="q" href="#quote">Get a quote</a></div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script src="https://unpkg.com/lenis@1.1.14/dist/lenis.min.js"></script>
<script src="https://unpkg.com/split-type@0.3.4/umd/index.min.js"></script>
<script src="_shared/premium2.js"></script>
<script src="site.js"></script>
</body></html>`;
};
