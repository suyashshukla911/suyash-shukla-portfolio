const fs = require('fs'),
  sharp = require('sharp'),
  read = (f) => fs.readFileSync(f, 'utf8'),
  write = fs.writeFileSync
const {
  PROJECTS: P,
  EXPERIENCE: E,
  PROFILES: R,
  CERTS: C,
  PROUD_OF: H,
  SKILLS,
} = new Function(read('portfolio-data.js') + ';return {PROJECTS,EXPERIENCE,PROFILES,CERTS,PROUD_OF,SKILLS}')()
const A = require('./campus.json'),
  M = require('./royal/catalog.json'),
  base = 'https://suyashshukla911.github.io/suyash-shukla-portfolio/',
  portrait = 'media/images/profile.webp'
const nav = {
  index: 'Home',
  work: 'Work',
  aerospace: 'Aerospace',
  labs: 'Labs',
  experience: 'Experience',
  honors: 'Honors',
  journal: 'Journal',
  studio: 'Studio',
  entrepreneurship: 'Entrepreneurship',
  contact: 'Contact',
}
const siteRoot = new URL('/', base).href
const pages = {},
  thumbs = new Map(),
  str = (s) => String(s).replaceAll('"', '&quot;'),
  link = (u, t) => (u ? `<a href="${u}">${t} ↗</a>` : ''),
  row = (s) => `<div class="row">${s}</div>`
const originals = new Map()
function photo(f, t, hero = false, zoomable = false) {
  if (!fs.existsSync(f)) throw Error(f)
  const diagram = f.startsWith('media/assets/projects/')
  const full = diagram ? f.replace('media/assets/projects/', 'royal/diagrams/') : f
  if (diagram) originals.set(f.slice(6).replace('.webp', '.png'), full)
  if (!diagram && !fs.existsSync(full)) throw Error(full)
  let src = f.replace('.webp', '.thumb.webp')
  if (!fs.existsSync(src)) src = 'royal/thumb/' + f.replaceAll('/', '-')
  thumbs.set(f, src)
  const image = `<img decoding="async" ${!hero && diagram ? 'loading="lazy"' : ''} src="${hero || diagram ? f : src}" ${hero || diagram ? '' : 'srcset="' + src + ' 480w, ' + f + ' 1200w" sizes="(max-width:760px) 90vw, 45vw"'} data-source="portfolio" alt="${str(t)}" width="720" height="520" ${hero ? 'fetchpriority="high"' : 'loading="lazy"'}>`
  return diagram || zoomable
    ? `<button class="photo" data-full="${full}" aria-label="Enlarge ${str(t)}">${image}</button>`
    : `<div class="photo">${image}</div>`
}
const gallery = (pics, t, zoomable = false) =>
  `<div class="gallery">${pics.map((f, i) => photo(f, t + ' · ' + (i + 1), false, zoomable)).join('')}</div>`
const intro = (k, t, p) => `<section class="intro"><small>${k}</small><h1>${t}</h1><p>${p}</p></section>`
const spread = (pic, t, body, r = false, k = '') =>
  `<section class="spread ${r ? 'reverse' : ''}"><div>${pic}</div><div><small>${k}</small><h2>${t}</h2>${body}</div></section>`
const video = (s, t, poster = s + '.webp', hasSound = true) =>
  `<div class="filmPlayer">
    <video autoplay preload="none" muted loop playsinline disablepictureinpicture aria-label="${str(t)}" ${poster ? 'poster="'+poster+'"' : ''} data-src="${s}.mp4${hasSound ? '?v=2' : ''}"></video>
    <button class="filmSound" type="button" ${hasSound ? 'aria-pressed="false" title="Unmute"' : 'disabled title="No audio track"'} aria-label="${hasSound ? 'Sound for ' : 'No audio track for '}${str(t)}">
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 9h4l5-4v14l-5-4H3z"/>
        <path class="off" d="M16 10l5 5m0-5-5 5"/>
        <path class="on" d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>
      </svg>
    </button>
  </div>`
const panel = (t, body, id = '') =>
  `<section class="panel" id="${id || t.toLowerCase().replace(/[^a-z]+/g, '-')}"><h2>${t}</h2>${body}</section>`
const stats = `<div class="stats">${[
  ['15', 'Projects'],
  ['11', 'Internships'],
  ['18', 'Campus stories'],
  ['40 / 700', 'Top finish · solo'],
]
  .map(([v, l]) => `<div><b>${v}</b><small>${l}</small></div>`)
  .join('')}</div>`
const profiles = `<section id="find-me-online" aria-labelledby="online-title">
    <div class="onlineHeading"><h2 id="online-title">Find Me Online</h2><span>Profiles &amp; Learning Trails</span></div>
    <div class="onlineCards">${R.map(({name,desc,logo,url})=>`
      <a href="${url.replace(/\?WT\..*$/, '')}">
        <span class="onlineLogo"><img src="${logo}" width="34" height="34" alt=""></span>
        <strong>${name}</strong><span>${desc}</span><span class="onlineVisit">Visit profile ↗</span>
      </a>`).join('')}
    </div>
  </section>`
const filters = (list, search = false) =>
  row(
    (search
      ? '<input type="search" id="search" placeholder="Search notes" aria-label="Search notes"><button id="layout">List view</button>'
      : '') +
      ['All', ...new Set(list)]
        .map((x) => `<button data-filter="${x}" aria-pressed="${x === 'All'}">${x}</button>`)
        .join(''),
  ) + '<output id="matches"></output>'
const grid = (html) => `<div class="grid">${html}</div>`
const reveal = spread(
  video('royal/reveal', 'CyberHEX logo reveal'),
  'A circuit becomes a crest.',
  '<p>I designed the CyberHEX reveal around a simple visual sequence. Fine traces converge into a shield, then the club emblem resolves in gold.</p>' +
    link('experience.html#cyber-hex', 'Inside CyberHEX'),
  false,
  'Motion design · CyberHEX',
)
const form = `<form id="connect" method="post" action="/contact"><label>Name<input required name="name" autocomplete="name" maxlength="100"></label><label>Email<input required name="email" autocomplete="email" type="email" maxlength="200"></label><label>Topic<select name="topic">${['Collaboration', 'Internship', 'Project question', 'Special Mewa Laddoo', 'Other'].map((t) => '<option>' + t + '</option>').join('')}</select></label><label>Message<textarea required name="message" rows="4" maxlength="3000"></textarea></label><input type="checkbox" name="botcheck" hidden tabindex="-1"><label><input required type="checkbox" name="consent"> I agree to share my details with Suyash for a reply.</label><button class="gold" type="submit" disabled>Submit</button><output aria-live="polite"></output></form>`
const profileURL = name => R.find(profile => profile.name === name).url
const profileLinks =
  '<nav class="profileLinks" aria-label="Profile shortcuts"><a href="work.html">Work ↗</a><a href="honors.html">Honors ↗</a><a href="journal.html">Journal ↗</a><a href="studio.html">Studio ↗</a>' + ['LinkedIn','GitHub'].map(name => '<a rel="me" href="'+profileURL(name)+'">'+name+' ↗</a>').join('') + '</nav>'
const orb = `<div class="orb">${photo(portrait, 'Suyash Shukla', true)}</div>`
const top = `<section class="spread hero"><div><small>@suyashshukla911 · Bengaluru, India</small><h1>Suyash<br><em>Shukla</em></h1><p>I’m based in Bengaluru and study AI and cybersecurity at St. Joseph’s University. I build connected devices, analyse network traffic and simulate UAV flight controls.</p><p>Find me on GitHub and LinkedIn as @suyashshukla911.</p>${row('<a class="gold" href="work.html">Explore my work ↗</a>' + link('labs.html', 'Try a lab'))}</div><div class="profileSide">${orb}${profileLinks}</div></section>`
const story = (i, t, r, copy) =>
  spread(
    photo(P[i].images[0], P[i].title, false, true),
    t,
    '<p>' + copy + '</p>' + link(P[i].slug + '.html', 'Read the story'),
    r,
    P[i].category,
  )
const routes = [
  ['Electronics', 'automated-vehicle-arduino'],
  ['Automation', 'home-automation'],
  ['IoT', 'smart-photo-frame'],
  ['Software', 'labs'],
  ['AI', 'autonomous-hackathon'],
  ['Security', 'cybersecurity-lab-work'],
  ['Aerospace', 'aerospace'],
]
const campusReel = (name, slug, indices, url = 'experience.html#' + slug, action = 'Event story') => {
  const event = A.find(entry => entry.slug === slug)
  return {name, url, action, images:indices.map(i => event.gallery[i])}
}
// Include personal photos only. Interleave the sets so similar shots stay apart.
const albums = [
  campusReel('Open Day', 'open-day-26-elixir-smart-frame', [0,4,1,3], 'smart-photo-frame.html', 'Explore the build'),
  campusReel('Cyber IQ', 'cyber-iq-2026', [0,1,2], undefined, 'Watch the quiz'),
  {name:'Onam',images:[6,2,7,1,4,3].map(i=>'royal/onam-'+i+'.webp'),url:'entrepreneurship.html#sales',action:'Visit the stall'},
  campusReel('CyberHEX', 'cyber-hex',[0,2,3,5,1,4]),
  campusReel('Convocation','convocation-2026',[3,0,2,4,7,5,1,6]),
  campusReel('IEEE RAS','ieee-robotics-automation-society',[1,0]),
  campusReel('Chanakya','chanakya-pleiades-paradox',[4,0,3,2,5]),
  campusReel('JET Club','jet-club-electronics-community',[5,3,4,2,6,8,7,9,1]),
  campusReel('CyberHEX Symposium','cyberx-symposium',[0,2,1,3]),
  campusReel('KiCad','kicad-hardware-design-workshop',[0,2]),
  campusReel('IISc Open Day','iisc-open-day-2026',[0]),
  campusReel('Occupier Connect','occupier-connect-2026',[1,0]),
  campusReel('Global Degrees','global-degrees-education-fair',[0,1,2]),
  campusReel('Shock Fest','shock-fest-sju',[0]),
  campusReel('Leela Palace','leela-palace-networking-event',[0,4,1]),
  campusReel('Rural outreach','rural-outreach-camp',[0]),
  campusReel('School outreach','government-school-student-outreach',[2,4,0,1]),
  campusReel('Orientation','msc-ai-cybersecurity-orientation',[0,1,2]),
  {name:'Lohia Corp',images:[1,2].map(n=>'media/assets/experience/lohia-corp-limited/images/0'+n+'.webp'),url:'experience.html#lohia-corp-limited',action:'About the internship'},
]
const snapshots = []
for (let round=0; round<Math.max(...albums.map(a=>a.images.length));round++) {
  for (const [album,{name, images}] of albums.entries()) {
    if(round>=images.length) continue
    const src=images[round]
    if(!src || !fs.existsSync(src))throw Error('Missing image for '+name)
    snapshots.push({album,src,alt:name+' · Photo '+(round+1)+' of '+images.length})
  }
}
const powerSwitch = '<button type="button" class="framePower" role="switch" aria-label="Frame power" aria-checked="true">On</button>'
const memoryFrame = `<section class="memory" id="memories" aria-labelledby="memory-title">
  <div>
    <small>Photo journal &nbsp; / &nbsp; Bengaluru</small>
    <h2 id="memory-title">My life in a <em>smart frame.</em></h2>
    <p>I built a photo frame around an ESP32. At Open Day, visitors changed the picture from their phones. This one cycles through my projects, campus events and first business.</p>
  </div>
  <div class="memoryViewer">
    <figure>
      <div class="board">
        <div class="displayGlass"><img id="memoryPhoto" loading="lazy" width="750" height="500" src="${snapshots[0].src}" alt="${snapshots[0].alt}"></div>
        <div class="boardLabel"><span><img src="royal/crest.svg?v=2" alt=""> / ESP32</span>${powerSwitch}<span id="memoryCount">SD &nbsp; 01 / ${snapshots.length}</span></div>
      </div>
      <figcaption><span id="memoryName">${albums[0].name}</span><a id="memoryLink" href="${albums[0].url}">${albums[0].action} ↗</a></figcaption>
    </figure>
  </div>
  <script type="application/json" id="memoryData">${JSON.stringify({albums:albums.map(({name,url,action})=>({name,url,action})),snapshots})}</script>
</section>`
pages.index =
  top +
  stats +
  memoryFrame +
  `<nav class="orbit">${routes.map(([n, u]) => link(u + '.html', n)).join('')}</nav>` +
  story(
    2,
    'From vertical lift to cruise.',
    true,
    'Follow a simulated tail-sitter through a change of attitude, then explore how a second controller can keep a CanSat mission running.',
  ) +
  story(7, 'Reading a network trace.', false, P[7].desc) +
  story(14, 'What did the scanner miss?', true, P[14].desc) +
  spread(
    photo(A[0].gallery[0], 'Cyber IQ'),
    'Play, test, repeat.',
    '<p>Try an AI pose game, play pinball or explore the Smart Frame.</p>' +
      link('labs.html', 'Open the arcade'),
    false,
    'Interactive labs',
  ) +
  spread(
    photo('royal/fest0.webp', 'Onam campaign'),
    'Special Mewa Laddoo',
    '<p>My homemade venture, from the first batch of dates and nuts to a collection of festive campaigns.</p>' +
      link('entrepreneurship.html', 'Explore the venture'),
    true,
    'Entrepreneurship',
  ) +
  reveal
const stallPhotos = [
  'Visitors tasting our sweets at the Onam stall',
  'The full menu above the stall before service',
  'An afternoon tasting at the counter',
  'Visitors choosing treats from the display',
  'Customers sampling food during the festival',
  'Taking questions about the menu',
  'Serving the evening crowd under the stall lights',
]
const venture = `<section id="sales">
<small>August–October 2026 · Direct orders and Onam</small>
<h2>₹27,460 in <em>gross sales.</em></h2>
<div class="stats"><div><b>19</b>Direct orders</div><div><b>₹10,460</b>Direct sales</div><div><b>₹17,000</b>One day at Onam</div></div>
<div class="splitNotes"><div><h3>Starting with small batches</h3><p>My order book included ₹9,860 in laddoos and ₹600 in chocolates. I packed repeat orders with handwritten notes and made a batch without cardamom for a customer.</p><p>After two purchases at Chickpete and Lulu totalling ₹2,059, ₹8,401 remained from those orders. That figure only accounts for those two purchases.</p></div>
<div><h3>What the stall taught me</h3><p>We served laddoos, Nawaabi Delights, choco pops, makhana bhel, bhel puri and coffee. We took in ₹17,000 and spent ₹17,000. Coffee didn’t sell as planned, and we lost roughly ₹4,000 of the money we put into it.</p><p>We still had stock left at closing. Next time I’d test demand for drinks before buying in bulk and track leftover stock separately from the day’s receipts.</p></div></div>
<div class="stall grid">${[2, 1, 7, 6, 3, 4, 5].map((n) => '<figure>' + photo('royal/onam-' + n + '.webp', stallPhotos[n - 1]) + '<figcaption>' + stallPhotos[n - 1] + '</figcaption></figure>').join('')}</div>
</section>
<section id="reviews"><small>Customer messages · Selected excerpts</small><h2>After the <em>first taste.</em></h2>
<div class="grid">${['It was yummy 😊', 'We enjoyed each of the items...', 'True all were very tasty 😊', 'The taste was awesome 😋', 'Loved everything ❤️', 'The dessert was awesomely delicious ...very rich and truly Nawabi..'].map((q) => '<blockquote>“' + q + '”</blockquote>').join('')}</div>
<p>Interest continued after the stall, too. When we couldn’t join another market, someone still asked how to try our makhana chaat.</p></section>`
pages.entrepreneurship =
  `<section class="spread hero"><div><small>Entrepreneurship · Homemade</small><h1>Special Mewa <em>Laddoo</em></h1><p>I make these laddoos with imported dates, nuts, seeds and desi ghee. Dates give each batch its sweetness, with no added sugar.</p>${row('<a class="gold" href="#prices">₹1,400 per kg ↓</a>' + link('contact.html?topic=mewa', 'Ask about a batch'))}</div>${photo('royal/fest0.webp', 'Special Mewa Laddoo · Onam campaign', true)}</section>` +
  venture +
  panel(
    'From a sample to a box',
    `<div class="stats"><div><b>₹40</b>Sample piece</div><div><b>₹350</b>250 g minimum order</div><div><b>₹1,400</b>One kilogram</div></div><p>Sample pieces are available separately. Choose a quantity to estimate the price before you enquire.</p><label>Quantity <select id="quantity">${Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}">${(i + 1) * 250} g</option>`).join('')}</select></label> <output id="price" aria-live="polite">₹350</output> · ${link('contact.html?topic=mewa', 'Enquire about availability')}`,
    'prices',
  ) +
  spread(
    video('royal/mewa', 'Preparing the laddoo mixture'),
    'Inside the kitchen',
    '<p>Almonds, cashews and walnuts give the laddoos their crunch. I mix in watermelon, muskmelon, pumpkin and sunflower seeds, then add makhana, cardamom and desi ghee.</p><p>Contains tree nuts and milk. The advertised shelf life is up to 20 days.</p>',
    true,
    'Making the mixture',
  ) +
  spread(
    gallery(['royal/fest1.webp', 'royal/fest2.webp'], 'Laddoo artwork'),
    'One recipe, different occasions',
    '<p>I promoted Special Mewa Laddoo to neighbours and colleagues, adapting the posters for occasions including Ganesh Chaturthi and Onam. Each design puts the ingredients and the finished sweet side by side.</p>',
    false,
    'Brand & campaigns',
  ) +
  panel(
    'The festive collection',
    '<p>Alongside Special Mewa Laddoo, the range includes coconut laddoos in four flavours (plain, jaggery, badam, and badam with gulkand), assorted chocolates, chocolate chip cookies, chocolate cake and Nawaabi Delights in Badam Khaas and Cashew Delight. The campaign price for Nawaabi Delights was ₹80 each.</p>' +
      filters(M.map((x) => x.festival)) +
      `<div id="poster-grid" class="grid">${M.map((x) =>
        `<article data-group="${x.festival}">${photo(x.src, x.product + ' · ' + x.festival)}<small>${x.festival}</small><h3>${x.product}</h3></article>`
      ).join('')}</div><button id="more-posters" aria-controls="poster-grid" aria-expanded="false" hidden>Show all posters</button>`,
    'campaigns',
  )

const groups = {
  ai: 'AI',
  software: 'Software',
  cyber: 'Security',
  automation: 'Hardware',
  aerospace: 'Aerospace',
}
const group = (p) => groups[p.domain] || p.category
const slides = (files,title) => `<div class="elixirSlides reel" aria-label="${str(title)}">${files.map((src,n)=>`<img loading="lazy" decoding="async" ${n===0?'src':'data-src'}="${src}" alt="${str(title)} · ${n+1}" aria-hidden="${n!==0}">`).join('')}</div>`
const circuits = {
  'home-automation': [
    ['home','Home Automation System',P.find(p=>p.slug==='home-automation').github,'One Arduino Uno connects the keypad, sensors and motors.'],
    ['i2c','Home Automation I2C','https://www.tinkercad.com/things/5o9oir6l4JB-home-automation-i2c','Two Arduino Uno boards communicate over I²C to share sensor readings and coordinate outputs.']
  ],
  'automated-vehicle-arduino': [
    ['vehicle','Automated Vehicle Using Arduino',P.find(p=>p.slug==='automated-vehicle-arduino').github,'An Arduino Uno reads distance and motion sensors and controls two DC motors through an L293D driver.']
  ]
}
function circuitPanel(items) {
  if (!items) return ''
  return panel('Tinkercad circuits',items.map(([id,title,url,description])=>
    spread(photo('royal/'+id+'.webp',title+' wiring',false,true),title,
      '<p>'+description+'</p>'+row(link(url,'Open in Tinkercad')+link('royal/'+id+'.pdf','Schematic PDF')))
  ).join(''),'circuits')
}
const projectPhotos = p => (circuits[p.slug] || []).map(([id])=>'royal/'+id+'.webp').concat(p.images)
pages.work =
  intro(
    'Project library',
    'From circuits to <em>software.</em>',
    'Open a build to see its architecture, constraints and results.',
  ) +
  spread(
    `<div class="elixirSlides" aria-label="Smart Frame demonstration">${[
      [0,'Presenting my ESP32 photo frame to visitors at ELIXIR'],
      [2,'The wired ESP32 prototype and its colour display'],
      [1,'Demonstrating phone controls at the Smart Frame table'],
      [3,'Showing the Smart Frame to Open Day visitors'],
    ].map(([i,alt],n)=>`<img src="${A[11].gallery[i]}" alt="${alt}" aria-hidden="${n!==0}">`).join('')}</div>`,
    'Smart Frame at ELIXIR',
    '<p>At St. Joseph’s University, I showed visitors how to change the photo on my ESP32 frame from their phones.</p>' + link(P[6].slug + '.html', 'Read the story'),
    true, P[6].category,
  ) +
  filters(P.map(group)) +
  grid(
    P.map(
      (p) =>
        `<article data-group="${group(p)}">${slides(projectPhotos(p),p.title)}<small>${p.category}</small><h2>${link(p.slug + '.html', p.title)}</h2><p>${p.desc}</p></article>`,
    ).join(''),
  )
for (const [i, p] of P.entries()) {
  nav[p.slug] = p.title
  pages[p.slug] =
    intro(p.category + ' · ' + p.status, p.title, p.desc) +
    row(
      (circuits[p.slug] ? link('#circuits','See circuits') : link(p.github,'Source code')) +
        link(
          i === 2
            ? 'aerospace.html'
            : i === 6
              ? 'labs.html#frame'
              : 'work.html',
          [2, 6].includes(i) ? 'Try the simulation' : 'All projects',
        ),
    ) +
    spread(
      slides(projectPhotos(p).concat(i===6 ? A[11].gallery : []),p.title),
      'How it works',
      '<p>' + p.architecture + '</p><p>' + p.tech + '</p>',
      false,
      p.tags.join(' · '),
    ) +
    panel(
      'The constraint',
      '<p>' + p.challenges + '</p><h3>Outcome</h3><p>' + p.results + '</p><p>' + p.learnings + '</p>',
    ) +
    circuitPanel(circuits[p.slug]) +
    panel(
      i === 6 ? 'Prototype & Open Day' : 'Project gallery',
      gallery(i === 6 ? p.images.concat(A[11].gallery) : p.images, p.title, true),
    )
}
const companies = require('./companies.json')
const stories = A.filter(a=>a.slug!=='e-waste-awareness')
const detailTitles = {}
const documents = {4:[0,10],6:[1],9:[0],13:[1,2]}
const campus = stories.map(a=>{
  const i = A.indexOf(a), id = 'campus-'+a.slug
  const pictures = a.gallery.filter((_,j)=>!documents[i]?.includes(j))
  const extras = a.gallery.filter((_,j)=>documents[i]?.includes(j))
  const clip = i===0 ? video(a.clip.replace(/\.mp4$/, ''),'Cyber IQ quiz round',null) : i===5 ? video('royal/reveal','CyberHEX reveal') : ''
  detailTitles[id] = a.title
  pages[id] = intro(a.badge,a.title,a.summary) +
    `<section class="storyBody"><div><small>${a.period}</small><h2>${a.role}</h2>${a.sections.map(s=>'<h3>'+s.title+'</h3><p>'+[s.body].flat().join('</p><p>')+'</p>').join('')}</div>${clip}</section>` +
    panel('Photo gallery',pictures.length>1
      ? slides(pictures,a.title)+'<details><summary>View all '+pictures.length+' photos</summary>'+gallery(pictures,a.title,true)+'</details>'
      : gallery(pictures,a.title,true)) +
    (extras.length ? panel('Event material',gallery(extras,a.title,true)) : '')
  return `<article id="${a.slug}" data-group="${a.type}"><div class="${clip?'quizMedia':''}">${slides(pictures,a.title)}${clip}</div><div><small>${a.badge}</small><h3>${a.title}</h3><b>${a.role}</b><p>${a.summary}</p>${link(id+'.html','Read more')}</div></article>`
}).join('')
pages.experience =
  intro(
    '11 internships · 18 campus stories',
    'Experience <em>& leadership.</em>',
    'My path through industrial automation, electronics, machine learning and cybersecurity.',
  ) +
  row(
    link('#campus', 'Jump to campus') +
      link('#cyber-iq-2026', 'Cyber IQ') +
      link('#cyberx-symposium', 'CyberHEX Symposium'),
  ) +
  E.map(
    (x, i) =>
      `<section class="job" id="${x.slug}"><small>${x.date}</small><div><h2>${x.company}</h2><b>${x.role}</b><p>${x.detail}</p><small>${[x.sections?.find((s) => s.title.includes('Technology'))?.body || x.loc].flat().join(' · ')}</small>${row(link(companies[i], 'Organization') + link(['labs.html', 'work.html', 'work.html', 'work.html', 'aerospace.html#mission', 'work.html', 'smart-photo-frame.html', 'aerospace.html', 'churn-prediction.html', 'cybersecurity-lab-work.html', 'home-automation.html'][i], 'Explore related work'))}</div>${gallery(x.images, x.company)}</section>`,
  ).join('') +
  panel('Campus life', filters(stories.map((a) => a.type)) + grid(campus), 'campus')
pages.experience += panel(
  'Tools & skills',
  grid(
    SKILLS.map(
      (s) =>
        '<article><h3>' +
        s.name.slice(5) +
        '</h3>' +
        s.groups
          .filter((g) => g.title !== 'Recognition')
          .map((g) => '<small>' + g.title + '</small><p>' + g.tags.join(' · ') + '</p>')
          .join('') +
        '</article>',
    ).join(''),
  ),
  'skills',
)
const cert = (x) =>
  `<article>${gallery(x.images, x.title)}<small>${x.issuer}</small><h3>${x.title}</h3>${x.learning ? '<p>' + x.learning + '</p>' : ''}${link(x.pdf || x.verification, x.pdf ? 'Certificate' : 'Verify credential')}</article>`
const films = [
  ['Tech-O-Innova','25 August 2022 · First place','Roll On was my first video editing win. I filmed the opening ceremony, classroom exhibits and the students explaining their projects at Pt. Deen Dayal Upadhyaya Sanatan Dharma Vidyalaya in Kanpur. That day got me hooked on editing.',[7,8,5,2,3,4],0],
  ['Romanticism','Erudit International 2022 · First place','For the video editing competition at Allenhouse, I paired lines of poetry with scenes from everyday life.',[16,15,17,6],2],
  ['SOCHO NA','Lung Care Foundation · National third prize','At BNSD Shiksha Niketan, Kanpur, I made a visual version of the clean air anthem for Saaf Hawa Aur Naagrik. The edit moves from traffic on a busy street to flowers and open skies.',[11,12,13],1],
  ['Fake Reality','Xpression · ISKCON Kanpur · Top 50 of 300','My film explored screen use and overthinking. I finished in the top 50 out of 300 entries and was offered a trip to Vrindavan.',[10],null],
]
const filmStories = (studio)=>films.filter(film => !studio || film[4] !== null).map(([title,label,body,pics,n],i)=>{
  const files=pics.map(j=>'royal/award'+j+'.webp')
  const media=studio ? video('royal/film'+n,title) : slides(files,title)
  const action=n===null ? link('royal/xpression.pdf','Competition brief') :
    link((studio?'honors':'studio')+'.html#film-'+n,studio?'See the award':'Watch the film')
  return spread(media,title,'<p>'+body+'</p>'+action,i%2===1,label).replace('<section ',`<section id="film-${n??'xpression'}" `)
}).join('')
const collegeAwards = `<section id="college-awards">
<small>St. Joseph’s University · October 2023</small><h2>Swagath & Prathibha</h2>
<p>I won at Swagath, our freshers’ day. Prathibha followed soon after, and I finished as runner-up.</p>
<div class="awardPair">
<figure>${slides([0,1,2].map(i=>'royal/swagath-'+i+'.webp'),'Swagath 2023')}<figcaption>Swagath 2023 · Winner</figcaption></figure>
<figure>${photo('royal/prathibha.webp','Prathibha 2023 runner-up trophy')}<figcaption>Prathibha 2023 · Runner-up</figcaption></figure>
</div></section>` +
  spread(photo('royal/edesia.webp','Edesia ’23 first prize certificate and medal for Sweet Delights'),
    'Edesia ’23','<p>I won first prize in Sweet Delights, a food reels competition organised by the Department of Food Science and Technology at St. Joseph’s University.</p>',true,'11 November 2023 · First prize').replace('<section ', '<section id="edesia" ') +
  spread(
    `<div id="elektra" class="elixirSlides reel" style="aspect-ratio:1.41"><img loading="lazy" src="royal/elektra.webp" alt="Elektra 2025 poster presentation certificate" aria-hidden="false"><img loading="lazy" src="royal/award14.webp" alt="Winners on stage at Jyoti Nivas College" aria-hidden="true"></div>`,
    'First prize in poster presentation',
    '<p>On 20 February 2025, I represented St. Joseph’s University at the Power Bank Club’s Elektra competition at Jyoti Nivas College.</p>' +
      link(companies[11], 'Jyoti Nivas College'),
    false,
    'Elektra 2025',
  )
pages.certificates = intro('Honors','Course <em>certificates.</em>','My completed courses and professional credentials.') +
  grid([...C.filter((_,i)=>i!==3),H[1]].map(cert).join(''))
pages.workshops = intro('Honors','Technical <em>workshops.</em>','Workshop participation and training records.') +
  grid([H[0],C[3]].map(cert).join(''))
nav.certificates='Certificates'
nav.workshops='Workshops'
pages.honors =
  intro(
    'Recognition',
    'Milestones <em>& honors.</em>',
    'A selection of competition results, campus challenges and completed courses.',
  ) +
  row(link('certificates.html','Certificates') + link('workshops.html','Workshops')) +
  filmStories(false) + collegeAwards +
  spread(
    photo(A[18].gallery[1], 'Orientation team challenge'),
    '132 centimetres',
    '<p>Our team built the tallest tower in the M.Sc. orientation challenge, working with limited materials and time.</p>' +
      link('experience.html#msc-ai-cybersecurity-orientation', 'Orientation gallery'),
    true,
    'Team challenge',
  ) +
  story(14, 'Top 40 of 700', false, P[14].desc) +
  panel(
    'On campus',
    row([0, 1, 6].map((i) => link('experience.html#' + A[i].slug, A[i].role + ' · ' + A[i].title)).join('')),
  ) +
  profiles
const notes = [
  [
    'Electronics',
    'When the frame is also the server',
    6,
    'A visitor at Open Day could change the display from a phone. Behind that simple action, the same ESP32 was serving a page, reading storage and driving a screen.',
    'I used an SD card to keep the photographs local. Motion sensing gave the frame another input, independent of the browser. The challenge was sharing the controller’s limited resources across those tasks.',
  ],
  [
    'AI',
    'Two numbers, one blind spot',
    14,
    'Change 12 to 21 on an invoice. The total means something different, but the character count is identical.',
    'My hackathon prototype compares short summaries and checks for missing text or large changes in length. Those checks can flag an unreadable scan. A reviewer still needs to check the values.',
  ],
  [
    'Aerospace',
    'The last row is not a landing',
    2,
    'The first VTOL log contains thousands of rows marked END. Treating all of them as flight would stretch the replay far beyond its useful portion.',
    'I trimmed each replay at the first END sample before looping it. Both logs show a large negative z value, so the chart preserves the signed coordinate and leaves the simulation’s limitations visible.',
  ],
  [
    'Security',
    'Reading a capture in context',
    7,
    'In the Redynox lab I inspected traffic with Wireshark. A burst of traffic can be an interesting place to start without being proof of an incident.',
    'A useful first question is what normal traffic looks like for that device. A burst during a scheduled backup means something different from the same activity on an idle machine.',
  ],
  [
    'Community',
    'Explaining a device at Open Day',
    6,
    'At ELIXIR I presented Smart Frame to faculty, students and visitors. A photograph changing on the screen gave everyone something concrete to ask about.',
    'I could follow the image back from the display to its SD card and then to the web dashboard. That sequence made the role of the ESP32 easier to explain.',
  ],
]
pages.journal =
  intro('Field notes', 'Inside the <em>process.</em>', 'Short essays on the decisions behind my projects.') +
  filters(
    notes.map((x) => x[0]),
    true,
  ) +
  grid(
    notes
      .map(
        ([k, t, i, a, b]) =>
          `<article data-group="${k}"><small>${k}</small><h2>${t}</h2><p>${a}</p><p>${b}</p>${link(P[i].slug + '.html', 'Read the case study')}</article>`,
      )
      .join(''),
  )
const mewaPosters = M.filter(x => x.product === 'Special Mewa Laddoo')
pages.studio =
  intro(
    'Video editing · Digital posters',
    'Creative <em>studio.</em>',
    'A selection of my films, motion graphics and campaign artwork.',
  ) +
  reveal +
  filmStories(true) +
  spread(
    slides(mewaPosters.map(x => x.src), 'Special Mewa Laddoo posters'),
    'Special Mewa Laddoo',
    '<p>I designed a poster for each festive campaign, from Christmas and New Year to Makar Sankranti, Guru Gobind Singh Jayanti and Republic Day.</p>' +
      link('entrepreneurship.html#campaigns', 'Explore the collection'),
    true,
    'Digital posters',
  ).replace('<section ', '<section id="mewa-posters" ')
pages.contact = `<section class="spread hero"><div><small>Bengaluru · India</small><h1>Would love to <em>connect.</em></h1><p>Ask about a project, a collaboration or a batch of homemade laddoos.</p></div>${orb}</section>${profiles}`
pages['404'] = intro('404', 'Off course.', 'This page could not be found.') + link(base, 'Return home')
nav['404'] = 'Page not found'

const flightNotes = [
  [18, 26, 'Wing lift', 'In my VTOL simulation, the wings take over from thrust as the aircraft gains forward speed. Follow the transition from hover to cruise.', '#sequence', 'Flight modes'],
  [49, 30, 'Thrust & takeoff', 'A tail-sitter starts upright. In my model, thrust lifts the aircraft off the ground and balances its weight in hover.', 'tail-sitting-vtol.html', 'View the VTOL project'],
  [78, 25, 'Pitch control', 'As the nose tips forward, thrust shifts from lifting the aircraft to accelerating it. My pitch controller tracks the target angle during that change.', '#feedback', 'Follow the feedback loop'],
  [87, 73, 'Forward flight', 'Once the wing carries enough load, the aircraft can cruise. My flight sequence separates this phase from hover and the transition between them.', '#sequence', 'See the flight sequence'],
  [50, 77, 'State estimation', 'The controller needs an estimate of how the aircraft is moving. My control diagram shows how inertial, altitude and airspeed readings feed that estimate.', '#feedback', 'Trace the sensor readings'],
  [20, 65, 'Flight data', 'I used the simulation log to inspect how z changes over time. The replay keeps its original sign so you can examine the sharp drop directly.', '#logbook', 'Replay the data'],
]
pages.aerospace =
  `<section class="deck">
<div class="brief"><small>Simulation · Flight controls</small><h1>Flight <em>deck.</em></h1>
<p>Explore my tail-sitter simulation through six points on a fixed-wing UAV illustration.</p></div>
<div class="hangar"><canvas tabindex="0" id="aircraft" aria-label="Illustrative UAV. Use arrows to turn and Home to reset."></canvas>
<svg class="leader" aria-hidden="true"><line/><circle r="4"/></svg>
${flightNotes.map(([x,y,title],i)=>`<button style="left:${x}%;top:${y}%" data-part="${i}" aria-controls="note-${i}" aria-pressed="${!i}" aria-label="${i+1}. ${title}">${i+1}</button>`).join('')}
<small id="part">Drag to rotate · Select a number</small></div>
<div class="notes">${flightNotes.map(([, ,title,body,url,label],i)=>`<details name="system" ${i?'':'open'}><summary><small>0${i+1}</small> ${title}</summary><div id="note-${i}"><p>${body}</p>${link(url,label)}</div></details>`).join('')}</div>
</section>
<div class="route"><div><small>Flight milestones</small>${row(link('experience.html#bharat-space-education-research-centre', 'Dec 2025 · VTOL') + link('#mission', 'Feb 2026 · CanSat') + link('#pilot', 'Dec 2026 · Remote Pilot 101'))}</div>
</div>
<section class="panel" id="logbook">
<div class="replay">
<div class="flightPath" aria-hidden="true"><canvas id="flying"></canvas></div>
<div class="logHead"><h2>Replay the flight log</h2>
<small id="log">VTOL flight</small></div>
<p>Each pass replays one BSERC simulation. The UAV illustrates roll, pitch and yaw. The chart follows 12 seconds of recorded data at a time, showing the signed z coordinate rather than assuming it represents altitude.</p>
<canvas id="plot" aria-label="Signed z coordinate against simulation time in seconds"></canvas>
<output id="gauge" aria-live="off"></output></div><div class="schematics">
<figure id="sequence"><figcaption><small>01 / Flight modes</small><h3>From hover to cruise</h3><p>Read down the boxes to follow one simulated flight. The aircraft lifts off vertically and hovers. As it accelerates, the wings begin to carry its weight. For landing, the sequence reverses that transition.</p></figcaption>${photo('royal/fsm.webp','VTOL flight modes from ground checks to shutdown',true,true)}</figure>
<figure id="feedback"><figcaption><small>02 / Feedback control</small><h3>How the UAV corrects pitch</h3><p>Suppose the target pitch is 10° and the estimate is 7°. The controller uses the 3° difference to adjust its command. Sensors then measure the response, and the loop starts again.</p></figcaption>${photo('royal/control.webp','Feedback from sensor estimates to the flight controller',true,true)}</figure>
</div></section>` +
  panel(
    'CanSat deployment',
    `<div class="satStory"><div><small>India Space Lab · Feb–Mar 2026</small>
<h3>When should the servo release?</h3>
<p>I designed a deployment system with two microcontrollers and independent pressure sensors. A single altitude reading can occur twice, once on the way up and again on the way down. My logic checks the direction of travel before allowing release.</p>
<h3>What if a sensor fails?</h3>
<p>I documented how to check sensor readings and switch to a healthy backup. If neither path provides a reliable estimate, the system enters safe mode and withholds the servo command.</p>
<p>My design targets included a 10 ms control loop, a mass limit of 500 g and at least 30% power margin. These were engineering targets for the design study.</p>
${link('experience.html#'+E[4].slug,'India Space Lab experience')}</div>
<div><img src="royal/deployment.svg" alt="Two barometer and controller paths feed the descent and altitude checks before servo release. Invalid readings lead to safe mode.">
<figure>${photo(E[4].images[0],'India Space Lab training certificate')}<figcaption>Winter internship<br>India Space Lab · 2026</figcaption></figure></div></div>`,
    'mission',
  ) +
  panel('Remote Pilot 101', cert(C[0]), 'pilot')
const games = [
  [
    'AeroStrike',
    'games/aerostrike/build/web/index.html',
    'Launch the browser build of my pinball game. Allow a moment for Python to start.',
  ],
  [
    'ChessMind',
    'AI/chessmind/web/index.html',
    'Play against the chess engine or review a position. The board requires a connection to the ChessMind server.',
  ],
  [
    'Nachde Ne Saare',
    'games/dance/index.html',
    'Camera frames are processed in your browser. The game downloads the pose model when launched.',
  ],
]
const previews = [[0,2,1],[3,4,'chess-result'],['lab2'],[6,7,8,9,5]].map(set=>set.map(n=>'royal/'+(typeof n==='number'?'preview'+n:n)+'.webp'))
const frameFiles = A[11].gallery.concat(P[6].images)
const labPreviews = [
  ['lab2', 'Nachde Ne Saare'],
  ['preview0', 'AeroStrike'],
  ['preview4', 'ChessMind'],
  
  ['lab3', 'Smart Frame'],
  ['preview6', 'Phantom-Droid'],
  ['lab7', 'Flight replay'],
]
pages.labs =
  `<section class="spread arcadeIntro"><div><small>Interactive arcade</small><h1>Try the <em>builds.</em></h1>
<p>Preview the games and simulators in the frame. Launch a game below or jump straight to a lab.</p>
${row(link('#frame','Smart Frame') + link('#phantom','Phantom-Droid') + link('aerospace.html#logbook','Flight replay'))}</div>
<div class="memoryViewer"><div class="board"><div class="displayGlass"><div class="previewSlides">
${labPreviews.map(([file,name],i)=>`<img src="royal/${file}.webp" alt="${name}" aria-hidden="${i!==0}">`).join('')}
</div></div><div class="boardLabel"><span id="previewName">${labPreviews[0][1]}</span>${powerSwitch}<span id="previewIndex">01 / ${String(labPreviews.length).padStart(2,'0')}</span></div></div></div></section>` +
  games
    .map(([t, u, p], i) =>
      panel(
        t,
        `<div class="launch"><div><p>${p}</p><button data-game="${u}">Launch ${t}</button> <button data-fullscreen hidden>Fullscreen</button> <button data-stop hidden>Close game</button></div>${slides(previews[i],t)}</div><div class="stage"></div>`,
        i===2 ? 'dance-chameleon' : '',
      ),
    )
    .join('') +
  panel(
    'Smart Frame twin',
    `<div class="frameStudio"><div><script type="application/json" id="frames">${JSON.stringify(frameFiles)}</script><img id="display" width="800" height="600" src="${A[11].gallery[0]}" alt="Smart Frame at Open Day"><output id="screen"></output></div><div><small>ESP32 · SD card</small><h3>Open Day & build diagrams</h3><p>Watch the build and presentation at ELIXIR. The display sleeps when motion stops. Local playback continues without Wi-Fi.</p><div class="row"><button id="previousSlide" aria-label="Previous slide">←</button><button id="slidePlay">Pause slideshow</button><button id="next" aria-label="Next slide">→</button></div><label>Time per photo<select id="speed"><option selected value="2500">2.5 seconds</option><option value="4500">4.5 seconds</option><option value="8000">8 seconds</option></select></label><label><input type="checkbox" id="motion" checked> PIR motion detected</label><label><input type="checkbox" id="wifi" checked> Wi-Fi dashboard</label></div></div>`,
    'frame',
  ) +
  panel(
    'Phantom-Droid',
    `<div class="pairDemo"><div><small>Two tabs · Screen sharing</small><p>Open the viewer in a new tab and use this tab as the sender. The sender asks for consent before you can pick a window to share. Use a test window you own.</p>
<button id="pair">Launch two-tab demo ↗</button>
<div id="manual" hidden><p>Open the viewer first, then return here to start the sender.</p><div class="row"><a id="viewer" target="_blank" rel="noopener noreferrer">1 · Open viewer ↗</a><a id="sender">2 · Open sharing screen →</a></div></div><output id="pairStatus"></output></div>
${slides(previews[3],"Phantom-Droid")}</div>`,
    'phantom',
  )
function backLink(id) {
  const [url,title] = detailTitles[id] ? ['experience.html#campus','Campus Life'] :
    P.some(p=>p.slug===id) ? ['work.html','Work'] :
    ['certificates','workshops'].includes(id) ? ['honors.html','Honors'] : ['index.html','Home']
  return id==='index'?'':`<a class="returnLink" ${detailTitles[id] || P.some(p=>p.slug===id) ? 'data-context-back' : ''} href="${url}">← Back to ${title}</a>`
}
const menu = Object.entries(nav)
  .filter(([key]) => key !== '404')
  .slice(0, 10)
  .map(([u, n]) => link(u + '.html', n))
  .join('')
const search =
  link('entrepreneurship.html#prices', 'Special Mewa Laddoo · Prices') +
  link('certificates.html', 'Remote Pilot 101 · Certificates') +
  link('labs.html#dance-chameleon', 'Nachde Ne Saare') +
  Object.entries(nav)
    .filter(([key]) => key !== '404')
    .map(([u, n]) => link(u + '.html', n))
    .join('') +
  stories.map((a) => link('experience.html#' + a.slug, a.title)).join('')
for (let [id, content] of Object.entries(pages)) {
  let title = id === 'index' ? 'Suyash Shukla (@suyashshukla911) · Electronics, Cybersecurity & AI' : (detailTitles[id] || nav[id]) + ' · Suyash Shukla',
    url = base + (id === 'index' ? '' : id + '.html'),
    ogImg = base + 'media/images/og-card.png',
    desc = id === 'index'
      ? 'Suyash Shukla (@suyashshukla911) studies AI and cybersecurity in Bengaluru. Explore his electronics projects and find his GitHub and LinkedIn profiles.'
      : str(
          content
            .replace(/<[^>]+>/g, ' ')
            .replace(/\s+/g, ' ')
            .trim()
            .slice(0, 156),
        ),
    schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': siteRoot + '#website',
          name: 'Suyash Shukla',
          alternateName: ['suyashshukla911', 'Suyash Shukla Portfolio'],
          url: siteRoot,
          image: siteRoot + 'royal/icon-512.png',
          publisher: { '@id': siteRoot + '#person' },
        },
        {
          '@type': id === 'index' ? 'ProfilePage' : 'WebPage',
          '@id': url + '#page', url, name: title, description: desc,
          isPartOf: { '@id': siteRoot + '#website' },
          author: { '@id': siteRoot + '#person' },
          ...(id === 'index' ? { mainEntity: { '@id': siteRoot + '#person' } } : {}),
        },
        {
          '@type': 'Person',
          '@id': siteRoot + '#person',
          name: 'Suyash Shukla',
          alternateName: ['suyashshukla911', 'Suyash Shukla 911'],
          url: base,
          image: base + portrait,
          givenName: 'Suyash', familyName: 'Shukla', identifier: 'suyashshukla911',
          affiliation: { '@type': 'CollegeOrUniversity', name: 'St. Joseph’s University, Bengaluru' },
          description: 'Suyash Shukla uses @suyashshukla911 on GitHub and LinkedIn. He is based in Bengaluru, India, building connected electronics/IoT devices, cybersecurity and network traffic tools, AI applications, and aerospace flight control simulations.',
          homeLocation: { '@type': 'Place', name: 'Bengaluru, India' },
          knowsAbout: ['Electronics', 'Cybersecurity', 'Artificial Intelligence', 'Aerospace Engineering', 'Embedded Systems', 'Network Traffic Analysis', 'IoT', 'ESP32', 'Python'],
          sameAs: R.map((x) => x.url.replace(/\?WT\..*$/, '')),
        },
      ],
    }
  write(
    id + '.html',
    `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="google-site-verification" content="8M-WcKeMFiwIDT9rzRY4k9oSmZK5xqDNGiPmsR6jCeo"><meta name="viewport" content="width=device-width,initial-scale=1">
${id === '404' ? '<base href="' + base + '"><meta name="robots" content="noindex">' : ''}${detailTitles[id]?'<meta name="robots" content="noindex">':''}<title>${title}</title>
<meta name="description" content="${desc}"><meta name="author" content="Suyash Shukla"><meta name="theme-color" content="#0B0E16"><link rel="canonical" href="${url}">
<meta property="og:site_name" content="Suyash Shukla"><meta property="og:title" content="${title}"><meta property="og:url" content="${url}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website"><meta property="og:image" content="${ogImg}"><meta property="og:image:type" content="image/png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Suyash Shukla — Electronics, Cybersecurity, AI & Aerospace">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${desc}"><meta name="twitter:image" content="${ogImg}">
<link rel="icon" type="image/png" sizes="96x96" href="https://suyashshukla911.github.io/royal/favicon-96x96.png"><link rel="me" href="https://github.com/suyashshukla911"><link rel="me" href="https://www.linkedin.com/in/suyashshukla911/"><link rel="apple-touch-icon" sizes="180x180" href="royal/apple-touch-icon.png"><link rel="manifest" href="site.webmanifest">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<script>try{document.documentElement.dataset.theme=localStorage.theme||'dark'}catch{}</script>
<link rel="preload" href="royal/fonts/dm-sans-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="royal/fonts/fraunces-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="royal/site.css?v=35"><script defer src="royal/site.js?v=35"></script></head>
<body class="${id}"><a class="skip" href="#main">Skip to content</a><div id="progress"></div>
<header><a href="index.html" class="brand"><img src="royal/crest.svg?v=2" width="44" height="44" alt="Suyash Shukla home"> <span>Suyash Shukla</span></a><nav aria-label="Main sections">${['index','work','aerospace','labs','experience','entrepreneurship','honors','certificates','workshops','journal','studio'].map((u) => `<a href="${u}.html" ${id === u ? 'aria-current="page"' : ''}>${nav[u]}</a>`).join('')}</nav><div class="row"><button id="theme" aria-label="Switch color scheme">☼</button><button id="find" aria-label="Search and menu">Menu ☰</button><a class="gold" href="contact.html">Contact ↗</a></div></header>
<main id="main">${backLink(id)}${content}</main>
<footer><section class="spread"><div><small>Get in touch</small><h2>${id === 'contact' ? 'Send a message' : 'Would love to <em>connect.</em>'}</h2><p>For projects, internships and collaborations.</p>${link('assets/resume/Suyash-Shukla-Resume.pdf', 'Résumé')}</div>${form}</section><nav>${menu}</nav><p>© Suyash Shukla · Bengaluru</p></footer>
<dialog aria-label="Search portfolio" id="finder"><button class="close" aria-label="Close menu">×</button><h2>Find a page</h2><input type="search" aria-label="Search portfolio" placeholder="Search pages, projects and events"><nav>${search}</nav></dialog>
<dialog aria-label="Image viewer" id="zoom"><button class="close" aria-label="Close image">×</button><div class="zoomPane"><img alt=""></div><div class="row"><button id="magnify" aria-pressed="false">Actual size</button><button id="prev" aria-label="Previous image">←</button><output></output><button id="after" aria-label="Next image">→</button></div></dialog>
</body></html>`,
  )
}
const sitemapUrls = Object.keys(pages)
  .filter(k => k !== '404' && !detailTitles[k])
  .map(k => k === 'index' ? '' : k + '.html')
  .concat(['AI/chessmind/web/index.html', 'games/aerostrike/build/web/index.html', 'games/dance/index.html'])
  .map(path => base + path)
write('sitemap.txt', sitemapUrls.join('\n') + '\n')
write('sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapUrls.map(url => '  <url><loc>' + url.replaceAll('&', '&amp;') + '</loc></url>'),
  '</urlset>',
  '',
].join('\n'))
write('robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + base + 'sitemap.xml\n')
write('.nojekyll', '')
console.log(Object.keys(pages).length, thumbs.size)
;(async () => {
  for (const [src, out] of originals) {
    if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(src).mtimeMs) continue
    fs.mkdirSync(require('node:path').dirname(out), { recursive: true })
    await sharp(src).webp({ quality: 94, smartSubsample: true, effort: 3 }).toFile(out)
  }
  for (const [src, out] of thumbs)
    if (!fs.existsSync(out) || (out.startsWith('royal/') && fs.statSync(src).mtimeMs > fs.statSync(out).mtimeMs))
      await sharp(src).resize({ width: 480, withoutEnlargement: true }).webp({ quality: 79 }).toFile(out)
})()


