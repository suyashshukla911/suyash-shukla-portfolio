const $ = (id) => document.getElementById(id),
  all = (s, root = document) => [...root.querySelectorAll(s)]

const root = document.documentElement
try {
  root.dataset.theme = localStorage.theme || 'dark'
} catch {}
$('theme').onclick = () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light'
  try {
    localStorage.theme = root.dataset.theme
  } catch {}
}
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)')
const progress = $('progress')
function updateProgress() {
  const fraction = Math.max(0, Math.min(1, scrollY / Math.max(1, root.scrollHeight - innerHeight)))
  progress.style.width = fraction * 100 + '%'
  progress.classList.toggle('moving', scrollY > 50)
}
addEventListener('scroll', updateProgress, { passive: true })
addEventListener('resize', updateProgress)
addEventListener('pageshow', updateProgress)
const finder = $('finder'),
  zoom = $('zoom')
all('.close').forEach((b) => (b.onclick = () => b.closest('dialog').close()))
$('find').onclick = () => {
  finder.showModal()
  finder.querySelector('input').focus()
}
finder.querySelector('input').oninput = (e) =>
  all('a', finder).forEach((a) => (a.hidden = !a.textContent.toLowerCase().includes(e.target.value.toLowerCase())))
finder.onclick = (e) => {
  if (e.target.closest('a')) finder.close()
}
if (location.hash === '#find') $('find').click()
if (location.hash.startsWith('#association/')) location.replace('experience.html#' + location.hash.slice(13))
let photos = [],
  at = 0
const pane = zoom.querySelector('.zoomPane')
function enlarge(on) {
  pane.classList.toggle('actual', on)
  $('magnify').setAttribute('aria-pressed', String(on))
  $('magnify').textContent = on ? 'Fit image' : 'Actual size'
  pane.scrollTo(0, 0)
}
$('magnify').onclick = () => enlarge(!pane.classList.contains('actual'))
pane.querySelector('img').onclick = $('magnify').onclick
function view(n) {
  enlarge(false)
  at = (n + photos.length) % photos.length
  const p = photos[at],
    img = zoom.querySelector('img')
  img.src = p.dataset.full
  img.alt = p.querySelector('img').alt
  zoom.querySelector('output').textContent = img.alt + ' · ' + (at + 1) + ' / ' + photos.length
  $('prev').hidden = $('after').hidden = photos.length === 1
}
all('button.photo').forEach(
  (p) =>
    (p.onclick = () => {
      photos = all('button.photo', p.closest('.gallery,.grid,section') || p.parentElement).filter(
        (b) => !b.closest('[hidden]'),
      )
      view(photos.indexOf(p))
      zoom.showModal()
    }),
)
$('prev').onclick = () => view(at - 1)
$('after').onclick = () => view(at + 1)
addEventListener('keydown', (e) => {
  if (zoom.open && e.key.startsWith('Arrow')) view(at + (e.key === 'ArrowLeft' ? -1 : 1))
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault()
    $('find').click()
  }
})
let category = 'All'
// Return through browser history so the source page keeps its scroll position.
const back = document.querySelector('[data-context-back]')
if (back) {
  const nav = window.navigation
  const previous = nav?.entries().slice(0, nav.currentEntry.index).reverse()
    .find(entry => entry.url && new URL(entry.url).pathname !== location.pathname)
  const source = previous?.url || document.referrer
  if (source) {
    const url = new URL(source)
    const path = url.pathname.replace(/\/$/, '/index.html')
    const page = all('a', finder).find(a => a.pathname === path && !a.hash)
    if (page && url.origin === location.origin && path !== location.pathname) {
      const name = back.href.includes('experience.html#campus') && path.endsWith('/experience.html')
        ? 'Campus Life' : page.textContent.replace('↗', '').trim()
      back.textContent = '← Back to ' + name
      back.href = url.href
      back.onclick = e => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !history.length) return
        if (previous) {
          e.preventDefault()
          nav.traverseTo(previous.key)
        } else if (!nav && history.length > 1) {
          e.preventDefault()
          history.back()
        }
      }
    }
  }
}
const morePosters = $('more-posters')
const previewLimit = 8
let expanded = false
function filter() {
  const query = $('search')?.value.toLowerCase() || ''
  let count = 0
  all('[data-group]').forEach((a) => {
    a.hidden =
      !(category === 'All' || category === a.dataset.group) || !a.textContent.toLowerCase().includes(query)
    if (a.hidden) return
    count++
    if (morePosters && !expanded && count > previewLimit) a.hidden = true
  })
  $('matches').textContent = morePosters && !expanded && count > previewLimit
    ? 'Showing ' + previewLimit + ' of ' + count + ' posters' : count + ' results'
  if (morePosters) {
    morePosters.hidden = count <= previewLimit
    morePosters.textContent = expanded ? 'Show fewer posters' : 'Show all ' + count + ' posters'
    morePosters.setAttribute('aria-expanded', String(expanded))
  }
}
if (morePosters) {
  morePosters.onclick = () => {
    expanded = !expanded
    filter()
    if (!expanded) morePosters.scrollIntoView({block:'center',behavior:'instant'})
  }
  filter()
}
all('[data-filter]').forEach(
  (b) =>
    (b.onclick = () => {
      category = b.dataset.filter
      expanded = false
      all('[data-filter]').forEach((k) => k.setAttribute('aria-pressed', String(k === b)))
      filter()
    }),
)
if ($('search')) {
  $('search').oninput = filter
  $('layout').onclick = (e) => {
    e.target.textContent = document.querySelector('.grid').classList.toggle('list') ? 'Card view' : 'List view'
  }
}
// Reapply the active category when a browser reloads a history entry.
if ($('matches')) {
  document.addEventListener('click', e => {
    const link = e.target.closest('main a[href]')
    if (link && link.origin === location.origin && link.pathname !== location.pathname)
      history.replaceState({...history.state, category}, '')
  })
  const saved = all('[data-filter]').find(b => b.dataset.filter === history.state?.category)
  if (saved) saved.click()
}
if ($('quantity'))
  $('quantity').onchange = (e) => ($('price').textContent = '₹' + (+e.target.value * 350).toLocaleString('en-IN'))
const form = $('connect'),
  out = form.querySelector('output'),
  send = form.querySelector('button'),
  consent = form.elements.consent,
  local = location.origin === 'http://127.0.0.1:4726'
const contactEndpoint = local ? '/contact' : 'https://script.google.com/macros/s/AKfycbxlsnLZ8tdngCmBDDiva5m_Jx1AdRWD7kLFBgF907ar0Vcdv9F8wvwoftgxka1dXEu0wQ/exec'
let submitting = false
function updateSubmit() {
  send.disabled = submitting || !consent.checked
}
consent.addEventListener('change',updateSubmit)
window.addEventListener('pageshow',updateSubmit)
form.addEventListener('reset',()=>queueMicrotask(updateSubmit))
updateSubmit()
if (new URLSearchParams(location.search).get('topic') === 'mewa') form.elements.topic.value = 'Special Mewa Laddoo'
form.addEventListener('submit', async (e) => {
  e.preventDefault()
  if (submitting || !consent.checked || !form.reportValidity()) return
  const data = Object.fromEntries(new FormData(form))
  if (data.botcheck || data.consent !== 'on') return
  if (!data.name.trim() || !data.message.trim()) {
    out.textContent = 'Add your name and a message.'
    return
  }
  submitting = true
  updateSubmit()
  out.textContent = 'Sending…'
  try {
    if (!contactEndpoint) throw Error()
    const response = await fetch(contactEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': local ? 'application/json' : 'text/plain;charset=utf-8' },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(25000),
    })
    if (!response.ok || (await response.json()).success !== true) throw Error()
    form.reset()
    out.textContent = local ? 'Saved to the local inbox.' : 'Thank you! Your message was sent.'
  } catch {
    out.textContent = 'Delivery could not be confirmed. Your message is still here. Please try again.'
  } finally {
    submitting = false
    updateSubmit()
  }
})
const films = all('.filmPlayer video')
films.forEach(video => {
  const button = video.nextElementSibling
  video.muted = true
  const start = () => {
    if (!video.src) video.src = video.dataset.src
    video.play().catch(() => {})
  }
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) start()
    else video.pause()
  }, {rootMargin:'450px 0px'}).observe(video)
  if (button.disabled) return
  video.addEventListener('volumechange', () => {
    button.setAttribute('aria-pressed', String(!video.muted))
    button.title = video.muted ? 'Unmute' : 'Mute'
  })
  button.onclick = () => {
    if (video.muted) films.forEach(other => {
      if (other !== video) other.muted = true
    })
    video.muted = !video.muted
    if (video.paused) start()
  }
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) video.muted = true
  }).observe(video)
})
for (const button of all('.framePower')) {
  button.onclick = () => {
    const board = button.closest('.board')
    const off = board.classList.toggle('poweredOff')
    button.setAttribute('aria-checked', String(!off))
    button.textContent = off ? 'Off' : 'On'
    board.dispatchEvent(new Event('powerchange'))
  }
}
if ($('memoryData')) {
  const { albums, snapshots } = JSON.parse($('memoryData').textContent)
  for (let i = snapshots.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[snapshots[i], snapshots[j]] = [snapshots[j], snapshots[i]]
  }
  const image = $('memoryPhoto')
  const board = image.closest('.board')
  let visible = false
  let index = 0, timer, request = 0
  function showNow(slide) {
    const event = albums[slide.album]
    image.src = slide.src
    image.alt = slide.alt
    $('memoryCount').textContent = 'SD  ' + String(index+1).padStart(2,'0') + ' / ' + snapshots.length
    $('memoryName').textContent = event.name
    $('memoryLink').href = event.url
    $('memoryLink').textContent = event.action + ' ↗'
  }
  showNow(snapshots[0])
  function schedule() {
    clearTimeout(timer)
    if (document.hidden || !visible || board.classList.contains('poweredOff')) return
    const next = new Image()
    next.src = snapshots[(index + 1) % snapshots.length].src
    timer = setTimeout(() => show(index + 1), 2500)
  }
  async function show(n) {
    clearTimeout(timer)
    const ticket = ++request
    index = (n + snapshots.length) % snapshots.length
    const slide = snapshots[index], event = albums[slide.album]
    const next = new Image()
    next.src = slide.src
    try { await next.decode() } catch {
      if (ticket === request) schedule()
      return
    }
    if (ticket !== request) return
    image.src = slide.src
    image.alt = slide.alt
    if (!reduceMotion.matches) image.animate([{opacity:0.45},{opacity:1}],{duration:380})
    $('memoryCount').textContent = 'SD  ' + String(index+1).padStart(2,'0') + ' / ' + snapshots.length
    $('memoryName').textContent = event.name
    $('memoryLink').href = event.url
    $('memoryLink').textContent = event.action + ' ↗'
    schedule()
  }
  document.addEventListener('visibilitychange',schedule)
  board.addEventListener('powerchange',() => { request++; schedule() })
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    schedule()
  }).observe(board)
}
if ($('aircraft')) {
  import('./aircraft.js').catch(
    () => ($('part').textContent = '3D rendering unavailable. Select a marker for details.'),
  )
  import('./flight.js')
}
if ($('motion')) {
  all('[data-game]').forEach((b) => {
    const box = b.closest('section'),
      stage = box.querySelector('.stage'),
      close = box.querySelector('[data-stop]'),
      full = box.querySelector('[data-fullscreen]')
    const audio = document.createElement('button')
    if (b.dataset.game.includes('aerostrike')) {
      audio.hidden = true
      audio.textContent = 'Mute audio'
      full.after(audio)
      audio.onclick = () => {
        const bridge = stage.querySelector('iframe')?.contentWindow.AeroAudio
        if (!bridge) return
        const enabled = audio.textContent === 'Enable audio'
        bridge.set_enabled(enabled)
        audio.textContent = enabled ? 'Mute audio' : 'Enable audio'
      }
    }
    close.onclick = () => {
      audio.hidden = true
      stage.replaceChildren()
      b.hidden = false
      close.hidden = full.hidden = true
    }
    full.onclick = () => stage.querySelector('iframe').requestFullscreen?.()
    b.onclick = () => {
      all('[data-stop]').forEach((x) => x.click())
      const frame = document.createElement('iframe')
      frame.title = b.textContent
      frame.allow = b.dataset.game.includes('dance') ? 'camera; fullscreen' : 'fullscreen'
      frame.src = b.dataset.game
      stage.append(frame)
      audio.hidden = false
      audio.textContent = 'Mute audio'
      b.hidden = true
      close.hidden = full.hidden = false
    }
  })
  const frames = JSON.parse($('frames').textContent)
  let i = 0,
    timer,
    playing = !reduceMotion.matches
  function schedule() {
    clearTimeout(timer)
    if (playing && $('motion').checked && !document.hidden)
      timer = setTimeout(() => advance(1), Number($('speed').value))
  }
  function frame() {
    const awake = $('motion').checked,
      wifi = $('wifi').checked
    $('display').style.opacity = awake ? 1 : 0.06
    $('next').disabled = $('previousSlide').disabled = $('speed').disabled = !wifi
    $('slidePlay').textContent = playing ? 'Pause slideshow' : 'Play slideshow'
    $('screen').textContent =
      (awake ? 'TFT on' : 'Display asleep') +
      ' · SD ' +
      (i + 1) +
      ' / ' +
      frames.length +
      ' · ' +
      (wifi ? 'Online' : 'Offline')
    schedule()
  }
  function advance(delta) {
    i = (i + delta + frames.length) % frames.length
    $('display').src = frames[i]
    $('display').alt = (i < 5 ? 'Open Day photo ' + (i+1) : 'Smart Frame diagram ' + (i-4))
    frame()
  }
  $('motion').onchange = $('wifi').onchange = $('speed').onchange = frame
  $('next').onclick = () => advance(1)
  $('previousSlide').onclick = () => advance(-1)
  $('slidePlay').onclick = () => {
    playing = !playing
    frame()
  }
  reduceMotion.addEventListener('change', () => {
    if (reduceMotion.matches) {
      playing = false
      frame()
    }
  })
  document.addEventListener('visibilitychange', schedule)
  frame()
  function resetPair() {
    $('manual').hidden = true
    $('pairStatus').textContent = ''
    $('viewer').removeAttribute('href')
    $('sender').removeAttribute('href')
  }
  addEventListener('pageshow', resetPair)
  $('pair').onclick = () => {
    const token = crypto.randomUUID().replaceAll('-', '')
    const url = (role) =>
      'https://phantom-droid-screen-share.onrender.com/cyber/quick.html#role=' + role + '&launch=' + token
    const viewer = window.open(url('host'), '_blank')
    if (!viewer || viewer.closed) {
      $('viewer').href = url('host')
      $('sender').href = url('guest')
      $('manual').hidden = false
      $('pairStatus').textContent = 'The browser blocked a new tab. Use the two links above.'
      return
    }
    viewer.opener = null
    location.assign(url('guest'))
  }
}

// A deliberate second gesture at the edge moves through the main pages.
function setupPageSequence() {
  const pages = all('footer nav a')
  const path = location.pathname.replace(/\/$/, '/index.html')
  const index = pages.findIndex((a) => a.pathname === path)
  if (index < 0) return
  const next = pages[index + 1]
  if (next) {
    const more = next.cloneNode(true)
    more.className = 'continuePage'
    more.innerHTML = '<small>Continue to</small><strong></strong><span aria-hidden="true">↓</span>'
    more.querySelector('strong').textContent = next.textContent.replace('↗', '').trim()
    document.querySelector('footer').append(more)
  }
  let last = performance.now(),
    direction = 0,
    distance = 0,
    start,
    busy = false
  const atEdge = (d) => (d < 0 ? scrollY <= 1 : scrollY + innerHeight >= root.scrollHeight - 2)
  const blocked = (e) =>
    e.ctrlKey ||
    e.altKey ||
    e.shiftKey ||
    e.metaKey ||
    document.querySelector('dialog[open]') ||
    e.target.closest?.('input,select,textarea,video,canvas,iframe,[contenteditable]') ||
    ['name', 'email', 'message'].some((k) => form.elements[k].value.trim())
  function go(d) {
    const target = pages[index + d]
    if (busy || !target || !atEdge(d)) return
    busy = true
    location.assign(target.href + (d < 0 ? '#page-end' : ''))
  }
  if (location.hash === '#page-end') {
    history.replaceState(history.state, '', location.pathname + location.search)
    const land = () => scrollTo({ top: root.scrollHeight, behavior: 'instant' })
    const resize = new ResizeObserver(land)
    resize.observe(document.body)
    land()
    const stop = () => resize.disconnect()
    for (const type of ['wheel', 'touchstart', 'keydown', 'pointerdown'])
      addEventListener(type, stop, { once: true, passive: true })
    setTimeout(stop, 900)
  }
  addEventListener('pageshow', () => {
    busy = false
    last = performance.now()
    direction = 0
    start = null
  })
  addEventListener(
    'wheel',
    (e) => {
      const now = performance.now()
      if (now - last > 240) {
        direction = Math.sign(e.deltaY)
        distance = 0
      }
      last = now
      if (
        blocked(e) ||
        direction * e.deltaY <= 0 ||
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ||
        !atEdge(direction)
      ) {
        direction = 0
        return
      }
      distance += Math.abs(e.deltaY) * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1)
      if (distance >= 95) go(direction)
    },
    { passive: true },
  )
  addEventListener(
    'touchstart',
    (e) => {
      start =
        e.touches.length === 1 && !blocked(e) ? { point: e.touches[0], top: atEdge(-1), bottom: atEdge(1) } : null
    },
    { passive: true },
  )
  addEventListener('touchcancel', () => (start = null))
  addEventListener(
    'touchend',
    (e) => {
      const first = start,
        end = e.changedTouches[0]
      start = null
      if (!first || !end || blocked(e) || first.point.identifier !== end.identifier) return
      const dy = first.point.clientY - end.clientY
      if (
        Math.abs(dy) > 78 &&
        Math.abs(dy) > 1.5 * Math.abs(first.point.clientX - end.clientX) &&
        (dy < 0 ? first.top : first.bottom)
      )
        go(Math.sign(dy))
    },
    { passive: true },
  )
}
setupPageSequence()

// Overview cards stay on their covers until a visitor selects one.
const reels = new Map()
let selectedPreview
const inView = new IntersectionObserver(entries => {
  for (const entry of entries) reels.get(entry.target)(entry.isIntersecting)
})
for (const reel of all('.elixirSlides, .previewSlides')) {
  const images = all('img',reel)
  const preview = reel.matches('.work .elixirSlides, #campus .elixirSlides')
  if (images.length < 2) {
    if (preview) reel.addEventListener('click', () => selectedPreview?.(false))
    continue
  }
  const board = reel.closest('.board')
  let index = 0, timer, version = 0, visible = false, tapped = false
  function render(i) {
    images[index].setAttribute('aria-hidden','true')
    images[i].setAttribute('aria-hidden','false')
    index = i
    if (board) {
      $('previewName').textContent = images[i].alt
      $('previewIndex').textContent = String(i+1).padStart(2,'0')+' / '+String(images.length).padStart(2,'0')
    }
  }
  function schedule() {
    clearTimeout(timer)
    const ticket = ++version
    if (preview && selectedPreview !== select) {
      if (index) render(0)
      return
    }
    if (!visible || document.hidden || board?.classList.contains('poweredOff')) return
    const next = (index+1) % images.length
    const img = images[next]
    if (img.dataset.src) {
      img.src = img.dataset.src
      delete img.dataset.src
    }
    img.loading = 'eager'
    const ready = img.decode().then(() => true, () => false)
    timer = setTimeout(async () => {
      if (!await ready) return
      if (ticket !== version) return
      render(next)
      schedule()
    }, preview ? 800 : 2500)
  }
  function select(active) {
    if (active) {
      if (selectedPreview === select) return
      selectedPreview?.(false)
      selectedPreview = select
    } else {
      tapped = false
      if (selectedPreview === select) selectedPreview = null
    }
    schedule()
  }
  if (preview) {
    reel.tabIndex = 0
    reel.setAttribute('role','group')
    reel.addEventListener('pointerenter',e => { if (e.pointerType !== 'touch') select(true) })
    reel.addEventListener('pointerleave',e => { if (e.pointerType !== 'touch') select(false) })
    reel.addEventListener('focus',()=>select(true))
    reel.addEventListener('blur',()=>{ if (!tapped) select(false) })
    reel.addEventListener('click',event=>{
      select(true)
      // Touch selection persists across scrolling and focus changes.
      tapped = event.pointerType === 'touch' || matchMedia('(hover: none)').matches
    })
  }
  board?.addEventListener('powerchange',schedule)
  document.addEventListener('visibilitychange',schedule)
  reels.set(reel,shown => {
    visible = shown
    if (preview && !shown && !tapped) select(false)
    else schedule()
  })
  inView.observe(reel)
}

// Warm the destination HTML only when a visitor shows interest in a link.
const warmed = new Set()
function prefetchPage(event) {
  const a = event.target.closest?.('a[href]')
  if (!a || a.origin !== location.origin || a.pathname === location.pathname ||
      !a.pathname.endsWith('.html') || navigator.connection?.saveData || a.closest('.stage')) return
  const url = a.href.split('#')[0]
  if (warmed.has(url)) return
  warmed.add(url)
  const hint = document.createElement('link')
  hint.rel = 'prefetch'
  hint.href = url
  document.head.append(hint)
}
document.addEventListener('pointerover',prefetchPage)
document.addEventListener('focusin',prefetchPage)


