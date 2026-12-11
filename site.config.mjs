// site.config.mjs — Frontier Construction Ltd. (Winkler, MB)
// Photo-led contractor build (style 'P'): real project photography, no AI renders.
// Edit copy, reviews and objections here, then run ./build.sh. Copy edits never need new images.
//
// Scene: a farm family in the Pembina Valley, kitchen table at 9pm, phone in hand,
// deciding who to trust with a six-figure build and the next eight months of their life.
// That forces a dark, warm-graphite palette with the brand's own red as the single accent.

export default {
  slug: 'frontier',
  style: 'P',                       // P = photo-led lead-gen spine (templates/builder.mjs)
  wm: 'FRONTIER',
  sub: 'CONSTRUCTION LTD',
  concept: 'Custom Homes, Shops & Commercial Builders in Winkler, MB',
  description: 'Frontier Construction builds custom homes, shops and commercial spaces across Southern Manitoba. On time, on budget, with an update at every stage. Call (204) 332-2525.',
  siteUrl: 'https://www.frontierconstructionltd.ca',
  formEndpoint: '',                 // optional: a webhook/CRM URL (HighLevel, Formspree...). Empty = opens an email to Jon.

  // ---- design (OKLCH; never #000/#fff; one committed accent = the brand red #EF2D24) ----
  fontHref: 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,300..800&family=Figtree:ital,wght@0,400;0,500;0,600;1,400&family=Instrument+Serif:ital@0;1&display=swap',
  logoFontHref: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700&text=FRONTIECSULD%20&display=swap',
  bg:     'oklch(0.165 0.006 45)',
  bg2:    'oklch(0.205 0.007 45)',
  ink:    'oklch(0.955 0.006 75)',
  muted:  'oklch(0.73 0.01 60)',
  dim:    'oklch(0.56 0.01 55)',
  paper:  'oklch(0.948 0.008 75)',
  paperInk: 'oklch(0.21 0.008 45)',
  accent: 'oklch(0.615 0.228 28.8)',

  // ---- business facts (all verified from their site, Google and Facebook) ----
  biz: {
    name: 'Frontier Construction Ltd.',
    phone: '(204) 332-2525', tel: '+12043322525',
    email: 'jon@frontierconstructionltd.ca',
    street: '967 Adora Avenue', city: 'Winkler', region: 'MB', postal: 'R6W 0N6',
    geo: { lat: 49.1855801, lng: -97.9018228 },
    facebook: 'https://www.facebook.com/204buildbetter',
    instagram: 'https://www.instagram.com/frontierconstructionltd/',
    googleReviews: 'https://maps.google.com/?cid=8356813157477088463',
    googleRating: '5.0',
  },

  // ---- hero ----
  hero: {
    eye: 'Winkler, MB &middot; Custom homes &middot; Shops &middot; Commercial',
    h1: 'Build it right.<br><em>The first time.</em>',
    lede: 'Southern Manitoba&rsquo;s builder for custom homes, shops and commercial spaces. On time, on budget, with an update at every stage, so you never have to chase anyone.',
    cta: 'Get your build quote',
  },

  // real clients and projects, pulled from their gallery and Facebook posts
  ticker: ['Envirotech HQ', 'Gateway Resources', 'Green Opportunities', 'Jefferson Shop Condos', 'East Gate Plaza', 'Waber MFG', 'Intel Seeds', 'Active Living Centre, Miami', '6,224 sq ft childcare centre', 'Sandpiper Ensuite', 'Bonneville Residence', 'Family fire rebuild'],

  // ---- the pain (forum research: deposits, ghosting, ballooning quotes, blown timelines) ----
  pain: {
    k: 'Be honest',
    statement: 'You&rsquo;re not afraid of building. You&rsquo;re afraid of picking the wrong builder.',
    lines: [
      'The deposit that turned into a disappearing act.',
      'The quote that quietly doubled by drywall.',
      'The texts left on read for a week.',
      'The &ldquo;two more weeks&rdquo; that ran into winter.',
    ],
    turn: 'Every one of those stories has the same root cause. Not bad luck. A builder who stopped talking to you. <b>So we built Frontier around the opposite.</b>',
  },

  // ---- the Frontier standard (each promise sourced from their own site / posts) ----
  standard: {
    k: 'The Frontier standard',
    h: 'Four things you can <em>hold us to.</em>',
    note: 'Read our reviews and one name keeps coming up: <b>Jon</b>. Frontier is owner-led, so when you call, you&rsquo;re talking to the people who will actually build it.',
    rows: [
      { usual: 'Texts left on read', h: 'You&rsquo;ll always know where it stands.', p: 'We communicate every stage of the build, from the first site walk to the final walkthrough. What happened this week, what&rsquo;s next, what we need from you. No chasing.' },
      { usual: 'A low number that grows', h: 'The number is the number.', p: 'You get a clear, detailed scope before anything breaks ground. The goal is simple: on time, within budget, to your exact specs. If something changes, you hear it from us first, not from an invoice.' },
      { usual: 'You coordinating the chaos', h: 'One call runs the whole job.', p: 'Our own crew plus a strong network of Southern Manitoba sub-trades. You deal with one team, and one team answers for all of it.' },
      { usual: 'Shortcuts hidden behind drywall', h: 'Built to code. Built to last.', p: 'We build to the code and use quality materials, because we get called in to fix other builders&rsquo; shortcuts often enough to know exactly what not to do.' },
    ],
  },

  // ---- selected work (horizontal pan). img keys map to images below ----
  work: {
    k: 'Selected work',
    h: 'Wood or steel. Homes or headquarters. <em>Built better.</em>',
    items: [
      { img: 'w-envirotech', name: 'Envirotech HQ', type: 'Commercial headquarters', p: 'Black standing seam, glass and a feature stair. A head office built to make an impression.' },
      { img: 'w-sandpiper', name: 'Sandpiper', type: 'Ensuite renovation', p: 'Walnut millwork, terrazzo and brushed brass, with every reveal lined up.' },
      { img: 'w-jefferson', name: 'Jefferson', type: 'Shop condominiums', p: 'Two-tone steel and oversized overhead doors, built for trucks, tools and toys.' },
      { img: 'w-gateway', name: 'Gateway Resources', type: 'Industrial warehouse', p: 'A bright, clear-span production space with room for the forklifts to work.' },
      { img: 'w-greenopp', name: 'Green Opportunities', type: 'Commercial office', p: 'Built alongside Capital Building Systems. Bold rooflines and a glass corner office.' },
      { img: 'w-bonneville', name: 'Bonneville', type: 'Custom home', p: 'Bright, white and wide open. A family home built around the kitchen island.' },
    ],
  },

  // ---- services list (hover previews) ----
  services: {
    k: 'What we build',
    h: 'What do we build? <em>Whatever you need us to.</em>',
    note: 'Labour-only, construction management or full turnkey. You choose how involved you want to be.',
    items: [
      { img: 's-homes', h: 'Custom homes & rebuilds', p: 'From first sketch to keys in hand, including full rebuilds after a fire.' },
      { img: 's-renos', h: 'Renovations & additions', p: 'Kitchens, ensuites, additions and basements, finished like new construction.' },
      { img: 's-shops', h: 'Shops & post-frame', p: 'Wood or steel. Farm shops, truck shops, shop condos and cold storage.' },
      { img: 's-commercial', h: 'Commercial & leasehold', p: 'Offices, plazas, clinics, childcare and leasehold upgrades.' },
      { img: 's-exteriors', h: 'Exteriors & roofing', p: 'James Hardie, vinyl, standing-seam metal and specialty cladding.' },
      { img: 's-small', h: 'Repairs & small jobs', p: 'Yes, we still do small jobs. Big or small, we&rsquo;ll talk it through.' },
    ],
  },

  // ---- process (sticky image scrollytelling) ----
  process: {
    k: 'How it works',
    h: 'From first call to <em>final walkthrough.</em>',
    steps: [
      { img: 'p-call', h: 'Tell us what you&rsquo;re planning.', p: 'Call or send the project: rough size, rough budget, rough timeline. Rough is fine. That&rsquo;s what the first conversation is for.' },
      { img: 'p-site', h: 'We walk the site with you.', p: 'We look at the land or the space, ask the questions most builders skip, and bring ideas you hadn&rsquo;t thought of yet.' },
      { img: 'p-plan', h: 'You get a clear plan and price.', p: 'A detailed scope and schedule in writing, so you know exactly what you&rsquo;re getting, what it costs and when it happens.' },
      { img: 'p-build', h: 'We build. You stay in the loop.', p: 'Our crew and sub-trades get to work, and you hear from us at every stage. Weather, inspections, decisions: nothing is a surprise.' },
      { img: 'p-handoff', h: 'Walkthrough and handoff.', p: 'We walk every room with you and hand over a building we&rsquo;re proud to put our name on.' },
    ],
  },

  // ---- reviews: every one is real and verbatim (Google: 3, Facebook: 2) ----
  reviews: [
    { id: 'shania', name: 'Shania Ginter', source: 'Google', stars: 5, tag: 'Fire rebuild', text: 'Frontier rebuilt my parents&rsquo; home after it was destroyed by fire in April 2024. Every detail and aspect of my parents&rsquo; new home is wonderful, and Jon and his team were so helpful and thoughtful during the entire process. Thank you for helping my parents build their dream.' },
    { id: 'shelley', name: 'Shelley Penner', source: 'Facebook', stars: 5, tag: 'Repeat client', text: 'We have used Frontier Construction for several projects and have been extremely happy with the results. Jon is very professional, attentive to detail and offers excellent suggestions for improvement from our ideas. It can be difficult in finding an honest contractor that delivers great results while sticking to agreed timelines. We are so happy to highly recommend Frontier Construction and look forward to working with them again soon!' },
    { id: 'kandace', name: 'Kandace Wiebe', source: 'Google', stars: 5, tag: 'Rated: great price', text: 'Great to work with. Great attention to details, wonderful crew.' },
    { id: 'lucas', name: 'Lucas Wiens', source: 'Facebook', stars: 5, tag: 'House reno', text: 'They knocked our house reno out of the park. Hire these guys before someone else beats you to it. Rockstars.' },
    { id: 'anton', name: 'Anton Wiebe', source: 'Google', stars: 5, tag: 'Commercial client', text: 'Jon and his team are awesome to work with! Highly recommended.' },
  ],

  // ---- objections, phrased the way homeowners phrase them on forums. max 2 reviews each ----
  objections: {
    k: 'Straight answers',
    h: 'Your biggest worries about hiring a contractor. <em>Answered by people who had them.</em>',
    intro: 'We dug through homeowner forums to find the questions people are nervous to ask a builder out loud. Here they are, answered by us, and by clients who walked in with the same worry.',
    items: [
      { q: 'What if I pay the deposit and you just disappear?', a: 'Fair worry. It&rsquo;s the most common horror story out there. We&rsquo;re not a guy with a truck and a cell number. We&rsquo;re a Winkler company with a shop you can walk into at 967 Adora Avenue, a member of the Winkler &amp; District Chamber of Commerce, and commercial clients who keep hiring us back. Come see us.',
        proof: [ { r: 'shelley', quote: 'We have used Frontier Construction for several projects and have been extremely happy with the results.' }, { r: 'anton', quote: 'Jon and his team are awesome to work with! Highly recommended.' } ] },
      { q: 'Am I going to be chasing you for updates?', a: 'No. Communicating every stage of the build isn&rsquo;t a bonus, it&rsquo;s how we run every job. You&rsquo;ll know what&rsquo;s done, what&rsquo;s next and what we need from you, before you have to ask.',
        proof: [ { r: 'shania', quote: 'Jon and his team were so helpful and thoughtful during the entire process.' } ] },
      { q: 'How do I know the price won&rsquo;t blow up halfway through?', a: 'You get a detailed scope before we start, and the target never moves: on time, within budget, to your exact specs. If a site surprise changes the scope, we stop, explain it and agree on it with you before the work happens.',
        proof: [ { r: 'kandace', quote: 'Great to work with. Great attention to details, wonderful crew.', note: 'Price assessment: great price' } ] },
      { q: 'Will it actually be finished when you say it will?', a: 'Schedules are won in the planning. Materials ordered early, sub-trades booked in sequence, Manitoba weather windows built in. Then we hold to it.',
        proof: [ { r: 'shelley', quote: 'It can be difficult in finding an honest contractor that delivers great results while sticking to agreed timelines.' } ] },
      { q: 'Are you going to cut corners where I can&rsquo;t see them?', a: 'The parts you can&rsquo;t see are the parts we care about most: framing, flashing, building envelope, code. We get called in to repair other builders&rsquo; shortcuts often enough to know exactly what not to do.',
        proof: [ { r: 'kandace', quote: 'Great attention to details, wonderful crew.' }, { r: 'shelley', quote: 'Jon is very professional, attentive to detail&hellip;' } ] },
      { q: 'Is my project too small for you to care about?', a: 'We get asked this a lot. The answer is no. Schedules aren&rsquo;t always accommodating, but we commit to connecting and talking through every job, big or small. Renos, decks, sheds and repairs included.',
        proof: [ { r: 'lucas', quote: 'They knocked our house reno out of the park. Hire these guys before someone else beats you to it.' } ] },
      { q: 'Will you actually listen to what I want, or push your own plan?', a: 'Your ideas lead. Our job is to make them buildable, then make them better. Expect good questions, honest suggestions and a straight answer when something won&rsquo;t work.',
        proof: [ { r: 'shelley', quote: 'Jon is very professional, attentive to detail and offers excellent suggestions for improvement from our ideas.' } ] },
      { q: 'Can a local builder handle something this big, or this personal?', a: 'We&rsquo;ve delivered a commercial headquarters, warehouses, plaza framing and a 6,224 sq ft childcare centre. And when a family lost their home to fire, we rebuilt it from the ground up.',
        proof: [ { r: 'shania', quote: 'Frontier rebuilt my parents&rsquo; home after it was destroyed by fire in April 2024. Every detail and aspect of my parents&rsquo; new home is wonderful.' } ] },
    ],
  },

  // ---- final offer ----
  offer: {
    k: 'Start here',
    h: 'Tell us what you&rsquo;re building. <em>We&rsquo;ll tell you straight.</em>',
    p: 'Send us your project and Jon will get back to you to talk scope, budget and timing. No pressure and no obligation. Just a clear answer on what it will take, and whether we&rsquo;re the right fit.',
    next: [ 'We review your project and call you back.', 'We walk the site and talk it through.', 'You get a clear scope, price and schedule.' ],
    urgency: '<b>Heads up:</b> Southern Manitoba&rsquo;s building season is short, and spring start dates get spoken for over the winter. The earlier we talk, the more options you have.',
    button: 'Request my quote',
    types: ['Custom home or rebuild', 'Renovation or addition', 'Shop or post-frame building', 'Commercial or leasehold', 'Exterior, roofing or siding', 'Something smaller'],
    timing: ['As soon as possible', 'This building season', 'Next year', 'Just exploring'],
  },

  // ---- photography: real Frontier project photos from frontierconstructionltd.ca. each used once ----
  // key -> { w: max output width, alt }
  images: {
    'hero':         { w: 2200, q: 70, alt: 'Envirotech headquarters in Winkler, black standing-seam tower, built by Frontier Construction' },
    'w-envirotech': { w: 1300, alt: 'Envirotech headquarters sign corner against a blue sky' },
    'w-sandpiper':  { w: 1024, alt: 'Brushed brass rain shower and terrazzo in the Sandpiper ensuite' },
    'w-jefferson':  { w: 1800, alt: 'Two-tone steel shop condominium with overhead doors' },
    'w-gateway':    { w: 1800, alt: 'Aerial view of the Gateway Resources warehouse' },
    'w-greenopp':   { w: 1800, alt: 'Green Opportunities commercial office under a big prairie sky' },
    'w-bonneville': { w: 1800, alt: 'White kitchen and island in the Bonneville custom home' },
    's-homes':      { w: 1000, alt: 'Open living room in a Frontier custom home' },
    's-renos':      { w: 900,  alt: 'Brushed brass faucet on terrazzo' },
    's-shops':      { w: 1000, alt: 'Aerial view of new shop condominiums' },
    's-commercial': { w: 900,  alt: 'Bright commercial atrium with sculptural white stair' },
    's-exteriors':  { w: 900,  alt: 'Black metal cladding meeting grey siding on a shop corner' },
    's-small':      { w: 900,  alt: 'Walnut shelf detail with a potted plant' },
    'p-call':       { w: 1500, alt: 'Boardroom with a walnut table' },
    'p-site':       { w: 1500, alt: 'Warehouse exterior on a clear day' },
    'p-plan':       { w: 1200, alt: 'Office interior with black-framed glass' },
    'p-build':      { w: 1500, alt: 'Timber framing and trusses going up on a new building' },
    'p-handoff':    { w: 1200, alt: 'Finished white reception area with a plant' },
  },
};
