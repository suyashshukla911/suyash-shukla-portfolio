const $ = (id) => document.getElementById(id)
const pins = [...document.querySelectorAll('[data-part]')]
const notes = [...document.querySelectorAll('.notes details')]
function selectNote(index) {
  pins.forEach((pin,i)=>pin.setAttribute('aria-pressed',String(i===index)))
  document.querySelector('.hangar').dispatchEvent(new CustomEvent('highlight',{detail:index}))
}
pins.forEach((pin,i)=>{
  pin.onclick=()=>{
    notes[i].open=true
    selectNote(i)
  }
  notes[i].ontoggle=()=>selectNote(notes.findIndex(note=>note.open))
})
const canvas = $('plot'), ctx = canvas.getContext('2d')
const plane = $('flying')
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
let rows = [], sample = 0
function plot(){
  if (!rows.length) return
  const [t, mode, x, z, u, theta] = rows[sample]
  const w = canvas.clientWidth, h = canvas.clientHeight
  if(!w || !h) return
  const scale = Math.min(devicePixelRatio,2)
  if(canvas.width!==Math.round(w*scale)||canvas.height!==Math.round(h*scale)){
    canvas.width=Math.round(w*scale)
    canvas.height=Math.round(h*scale)
  }
  ctx.setTransform(scale,0,0,scale,0,0)
  ctx.clearRect(0,0,w,h)
  const start = Math.max(0,Math.min(t-8,rows.at(-1)[0]-12))
  const first = Math.round(start * 10)
  const segment = rows.slice(first,first + 121)
  const zs=segment.map(r=>r[3]), lo=Math.min(...zs), span=Math.max(...zs)-lo||1
  const X=v=>64+(v-start)/12*(w-90)
  const Y=v=>h-44-(v-lo)/span*(h-82)
  ctx.font='12px Mono, monospace'
  ctx.textAlign='right'
  ctx.fillStyle='#eee3ce'
  ctx.strokeStyle='#463e33'
  for(let i=0;i<=4;i++){
    const v=lo+i*span/4
    ctx.fillText(v.toFixed(1),60,Y(v)+4,56)
    ctx.beginPath()
    ctx.moveTo(64,Y(v))
    ctx.lineTo(w-26,Y(v))
    ctx.stroke()
  }
  ctx.textAlign='center'
  for(let i=0;i<=12;i+=w<480?4:2) ctx.fillText((start+i).toFixed(1)+'s',X(start+i),h-12)
  ctx.fillText('z',35,17)
  ctx.beginPath()
  segment.forEach(r=>ctx.lineTo(X(r[0]),Y(r[3])))
  ctx.strokeStyle='#e4bd73'
  ctx.lineWidth=2
  ctx.stroke()
  ctx.lineWidth=1
  ctx.beginPath()
  ctx.arc(X(t),Y(z),6,0,2*Math.PI)
  ctx.fillStyle='white'
  ctx.fill()
  $('gauge').textContent=[t.toFixed(1)+' s',mode.replaceAll('_',' '),'x '+x,'z '+z,'velocity u '+u,'recorded pitch '+(theta*180/Math.PI).toFixed(1)+'°'].join(' · ')
}

// One clock for both passes. Start just beyond the first turn so motion is immediate.
const logs = []
let elapsed = 500, last, frame, visible = false, distance = 0
function render(){
  const leg = elapsed / 10000
  const phase = Math.PI * leg
  const direction = Math.sin(phase)
  // Smooth the ends of a triangular path without pausing or resetting position.
  const x = .5 - .5 * Math.asin(.97 * Math.cos(phase)) / Math.asin(.97)
  const gain = reduce.matches ? .34 : 1
  const yaw = Math.PI/2 * Math.tanh(4 * direction) + gain * .22 * Math.sin(4 * phase)
  const pitch = gain * (.23 * Math.sin(3 * phase) + .08 * Math.sin(6 * phase))
  const roll = .72 + gain * (.42 * Math.cos(phase) + .28 * Math.sin(5 * phase))
  plane.style.transform = 'translate3d(' + distance * x + 'px,0,0)'
  plane.dispatchEvent(new CustomEvent('attitude',{detail:{roll,pitch,yaw}}))

  const log = logs[Math.floor(leg) % 2] || logs.find(Boolean)
  if (!log) return
  // Both files are sampled at 10 Hz. Always read forward, even on the return pass.
  const progress = leg < 1 ? x : 1 - x
  const next = Math.round(progress * (log.data.length - 1))
  if (rows === log.data && next === sample) return
  if (rows !== log.data) $('log').textContent = log.label
  rows = log.data
  sample = next
  plot()
}
function tick(now){
  if (last != null) elapsed = (elapsed + Math.min(now - last, 80)) % 20000
  last = now
  frame = requestAnimationFrame(tick)
  render()
}
function sync(){
  cancelAnimationFrame(frame)
  last = null
  if (visible && !document.hidden) frame = requestAnimationFrame(tick)
}
new IntersectionObserver(([entry])=>{
  visible = entry.isIntersecting
  sync()
},{rootMargin:'80px'}).observe(plane.closest('.replay'))
new ResizeObserver(()=>{
  distance = Math.max(0, plane.parentElement.clientWidth - plane.clientWidth)
  render()
}).observe(plane.parentElement)
new ResizeObserver(plot).observe(canvas)
document.addEventListener('visibilitychange',sync)
window.addEventListener('pageshow',sync)

async function loadLog(file,label,index){
  const response = await fetch('royal/' + file + '.json')
  if (!response.ok) throw Error(file)
  const data = await response.json()
  if (!data.length) throw Error(file)
  logs[index] = {data,label}
}
Promise.allSettled([loadLog('flight','VTOL flight',0),loadLog('step12','Step 12',1)]).then(()=>{
  if (!logs.some(Boolean)) $('gauge').textContent = 'Could not load the simulation logs.'
})
