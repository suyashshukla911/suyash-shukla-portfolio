import * as T from './three.module.min.js'

function setup(canvas) {
  const automatic = canvas.parentElement.classList.contains('flightPath')
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true })
  const scene = new T.Scene(),
    craft = new T.Group()
  scene.add(craft)
  const camera = new T.OrthographicCamera(-7, 7, 7, -7, 0.1, 70)
  camera.position.z = 24
  const paint = (color, shine = 38) =>
    new T.MeshPhongMaterial({ color, shininess: shine, specular: 0x525252, side: T.DoubleSide })
  const alloy = paint(0xac8957),
    silver = paint(0xf4d18d),
    graphite = paint(0x30363d),
    black = paint(0x12171f),
    trim = paint(0xc67b28),
    lens = paint(0xa46620, 95)
  scene.add(new T.HemisphereLight(0xf3f8ff, 0x9cb3ce, 1.35))
  function light(x, y, z, intensity, color) {
    const l = new T.DirectionalLight(color, intensity)
    l.position.set(x, y, z)
    scene.add(l)
  }
  light(-4, 8, 4, 2.05, 0xfff8ed)
  light(1, 3, -6, 1.7, 0xcadfff)
  light(4, -3, 3, 0.7, 0xffffff)
  function add(geo, mat) {
    const m = new T.Mesh(geo, mat)
    craft.add(m)
    return m
  }
  function oval(mat, x, y, z, a, b, c) {
    const m = add(new T.SphereGeometry(1, 40, 24), mat)
    m.position.set(x, y, z)
    m.scale.set(a, b, c)
    return m
  }
  function seam(points, r = 0.009, mat = graphite) {
    const curve = new T.CatmullRomCurve3(points.map((v) => new T.Vector3(...v)))
    add(new T.TubeGeometry(curve, 32, r, 6), mat)
  }
  // Join cross-sections into a closed surface, with separate upper and lower finishes.
  function shell(rings, top, bottom) {
    const n = rings[0].length,
      indices = [[], []]
    for (let j = 1; j < rings.length; j++)
      for (let i = 0; i < n; i++) {
        const a = (j - 1) * n + i,
          b = (j - 1) * n + ((i + 1) % n)
        indices[i < n / 2 ? 0 : 1].push(a, b, a + n, b, b + n, a + n)
      }
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(rings.flat(2), 3))
    g.setIndex(indices.flat())
    g.addGroup(0, indices[0].length, 0)
    g.addGroup(indices[0].length, indices[1].length, 1)
    g.computeVertexNormals()
    add(g, [top, bottom])
  }
  // Nose points along local +Z. Stations give longitudinal position, radius, height and centre.
  const hull = [
    [-3.8, 0.01, 0.01, 0.27],
    [-3.63, 0.085, 0.095, 0.26],
    [-2.6, 0.13, 0.14, 0.19],
    [-1.25, 0.19, 0.19, 0.08],
    [-0.55, 0.32, 0.26, 0.03],
    [0.2, 0.49, 0.35, 0],
    [0.9, 0.55, 0.42, -0.02],
    [1.55, 0.51, 0.4, -0.07],
    [2.12, 0.39, 0.31, -0.15],
    [2.55, 0.21, 0.19, -0.21],
    [2.74, 0.05, 0.06, -0.23],
    [2.77, 0, 0, -0.23],
  ]
  function ring([z, w, h, y]) {
    return Array.from({ length: 64 }, (_, i) => [
      w * Math.cos((i * Math.PI) / 32),
      y + h * Math.sin((i * Math.PI) / 32),
      z,
    ])
  }
  shell(hull.map(ring), alloy, graphite)
  for (const s of [-1, 1]) {
    seam(
      hull.map(([z, w, h, y]) => [s * w, y, z]),
      0.015,
      black,
    )
    seam(
      [
        [s * 0.41, -0.16, 2.06],
        [s * 0.49, 0.01, 1.7],
        [s * 0.46, 0.22, 1.37],
        [s * 0.36, 0.31, 1.03],
        [s * 0.21, 0.37, 0.79],
      ],
      0.023,
      trim,
    )
  }
  seam([...ring(hull[9]), ring(hull[9])[0]], 0.014)
  oval(graphite, 0, -0.23, 2.76, 0.105, 0.105, 0.18)
  oval(black, 0, -0.44, 2.08, 0.26, 0.25, 0.29)
  oval(graphite, 0, -0.49, 2.27, 0.2, 0.19, 0.17)
  oval(lens, 0, -0.5, 2.405, 0.106, 0.106, 0.057)
  oval(black, 0, -0.5, 2.446, 0.066, 0.066, 0.027)
  oval(silver, -0.035, -0.46, 2.47, 0.014, 0.014, 0.009)
  oval(graphite, 0, -0.41, 1.25, 0.28, 0.095, 0.47)
  // Cambered aerofoil sections with swept tips and canted winglets.
  function foil(stations, s, vertical = false, finish = alloy) {
    const rings = stations.map(([x, y, z, chord, t]) =>
      Array.from({ length: 48 }, (_, i) => {
        const a = (i * Math.PI) / 24,
          u = (1 - Math.cos(a)) / 2
        const h = t * Math.sin(a) * (1.35 - 0.74 * u)
        return vertical ? [h, y, z - chord * u] : [s * x, y + h, z - chord * u]
      }),
    )
    shell(rings, finish, graphite)
  }
  for (const s of [-1, 1]) {
    foil(
      [
        [0.18, 0.06, 1.05, 1.66, 0.145],
        [0.75, 0.09, 0.91, 1.49, 0.118],
        [2, 0.13, 0.62, 1.24, 0.095],
        [4.8, 0.23, 0.06, 0.78, 0.064],
        [5.72, 0.27, -0.17, 0.64, 0.045],
        [5.87, 0.31, -0.21, 0.6, 0.028],
        [5.89, 0.32, -0.22, 0.59, 0],
      ],
      s,
    )
    foil(
      [
        [5.78, 0.27, -0.16, 0.65, 0.055],
        [5.91, 0.42, -0.29, 0.55, 0.06],
        [6.02, 0.92, -0.62, 0.32, 0.035],
        [6.04, 0.99, -0.74, 0.19, 0],
      ],
      s,
    )
    foil(
      [
        [0, 0.23, -2.55, 1.05, 0.074],
        [1.57, 0.29, -3.25, 0.48, 0.04],
        [1.81, 0.31, -3.53, 0.2, 0],
      ],
      s,
    )
    seam(
      [
        [s * 0.58, 0.196, 0.38],
        [s * 2, 0.216, 0.07],
        [s * 4.78, 0.29, -0.3],
        [s * 5.79, 0.315, -0.49],
      ],
      0.008,
    )
    seam(
      [
        [s * 2, 0.197, -0.3],
        [s * 4.8, 0.274, -0.52],
        [s * 5.58, 0.3, -0.63],
      ],
      0.014,
    )
    seam(
      [
        [s * 5.82, 0.33, -0.24],
        [s * 5.91, 0.44, -0.3],
        [s * 6.02, 0.91, -0.63],
      ],
      0.017,
      graphite,
    )
    seam(
      [
        [s * 5.98, 0.8, -0.57],
        [s * 6.01, 0.82, -0.91],
      ],
      0.016,
      trim,
    )
    oval(black, s * 1.32, 0.11, -0.49, 0.083, 0.07, 0.34)
  }
  foil(
    [
      [0, 0.24, -2.19, 1.46, 0.1],
      [0, 0.56, -2.67, 1, 0.081],
      [0, 1.37, -3.31, 0.55, 0.047],
      [0, 1.46, -3.48, 0.39, 0],
    ],
    1,
    true,
    graphite,
  )
  for (const s of [-1, 1])
    seam(
      [
        [s * 0.08, 0.45, -3.31],
        [s * 0.049, 1.36, -3.73],
      ],
      0.015,
      alloy,
    )
  function reset() {
    craft.rotation.set(0.39, -0.54, -0.035, 'XYZ')
  }
  reset()
  const points = [[-4,.25,0],[-1.32,.11,-.49],[0,1,-3],[4,.25,0],[0,.3,1],[0,0,2.2]].map(p=>new T.Vector3(...p))
  const leader = canvas.parentElement.querySelector('.leader')
  const pins = canvas.parentElement.querySelectorAll('[data-part]')
  let selected = Array.from(pins).findIndex(pin=>pin.getAttribute('aria-pressed')==='true')
  function highlight(){
    if (!leader) return
    leader.style.visibility = selected < 0 ? 'hidden' : 'visible'
    if (selected < 0) return
    const p = points[selected].clone().applyMatrix4(craft.matrixWorld).project(camera)
    const line = leader.firstElementChild, dot = leader.lastElementChild
    line.setAttribute('x1',pins[selected].style.left)
    line.setAttribute('y1',pins[selected].style.top)
    const x = (1+p.x)*50+'%', y = (1-p.y)*50+'%'
    line.setAttribute('x2',x)
    line.setAttribute('y2',y)
    dot.setAttribute('cx',x)
    dot.setAttribute('cy',y)
  }
  canvas.parentElement.addEventListener('highlight',event=>{
    selected=event.detail
    highlight()
  })
  function draw() {
    renderer.render(scene, camera)
    highlight()
  }
  new ResizeObserver(() => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight
    if (!w || !h) return
    renderer.setPixelRatio(Math.min(automatic ? 2 : 1.5, devicePixelRatio))
    renderer.setSize(w, h, false)
    const radius = automatic ? 6.35 : Math.max(4.9, 6.25*h/w)
    camera.top = radius
    camera.bottom = -radius
    camera.left = (-radius * w) / h
    camera.right = -camera.left
    camera.updateProjectionMatrix()
    draw()
    canvas.parentElement.classList.add('ready')
  }).observe(canvas)
  if (automatic) {
    function align({detail: {roll, pitch, yaw}}){
      // The model points along +Z. Bank about its longitudinal axis after heading and pitch.
      craft.rotation.set(-pitch, yaw, roll, 'YXZ')
      draw()
    }
    canvas.addEventListener('attitude',align)
    align({detail:{roll:.78,pitch:0,yaw:Math.PI/2}})
  } else {
    // Hero: one frame clock for hand control, the glide home and cruising.
    const home = craft.quaternion.clone()
    const cruise = new T.Quaternion(),
      offset = new T.Quaternion(),
      attitude = new T.Euler()
    let frame = 0,
      timer,
      drag,
      returning,
      last,
      clock = 0,
      visible = false,
      manual = false
    function requestDraw() {
      if (!frame && visible && !document.hidden) frame = requestAnimationFrame(fly)
    }
    function fly(now) {
      frame = 0
      const dt = last == null ? 0 : T.MathUtils.clamp(now - last, 0, 50) / 1000
      last = now
      if (!manual && !reducedMotion.matches) {
        clock += dt
        // Gentle, continuous changes around the original camera-facing attitude.
        attitude.set(
          0.055 * Math.sin(clock * 1.13),
          0.105 * Math.sin(clock * 0.74),
          0.095 * Math.sin(clock * 0.92),
          'YXZ',
        )
        cruise.copy(home).multiply(offset.setFromEuler(attitude))
        if (returning) {
          const r = returning
          r.time += dt
          const t = Math.min(1, r.time / r.duration)
          // Match the moving target's velocity at the end, without stopping or snapping.
          const mix = T.MathUtils.smootherstep(t, 0, 1)
          const coast = r.speed * r.time * Math.exp(-r.time / 0.19)
          craft.quaternion.copy(r.from).multiply(offset.setFromAxisAngle(r.axis, coast))
          craft.quaternion.slerp(cruise, mix)
          if (t === 1) returning = null
        } else craft.quaternion.copy(cruise)
        requestDraw()
      }
      draw()
    }
    function takeControl() {
      clearTimeout(timer)
      manual = true
      returning = null
    }
    function restore() {
      clearTimeout(timer)
      cancelAnimationFrame(frame)
      frame = clock = 0
      manual = false
      drag = returning = last = null
      craft.quaternion.copy(home)
      requestDraw()
    }
    function settle(release) {
      clearTimeout(timer)
      if (reducedMotion.matches) return restore()
      manual = false
      last = performance.now()
      const from = craft.quaternion.clone()
      const velocity = release?.velocity.clone() ?? new T.Vector3()
      if (release) velocity.multiplyScalar(Math.exp(-(last - release.time) / 75))
      const speed = Math.min(velocity.length(), 2)
      returning = {
        from,
        time: 0,
        speed,
        axis: velocity.normalize(),
        duration: 1.25 + 1.05 * Math.sqrt(from.angleTo(home) / Math.PI),
      }
      requestDraw()
    }
    addEventListener('pagehide', restore)
    addEventListener('pageshow', (e) => {
      if (e.persisted) restore()
    })
    document.addEventListener('visibilitychange', restore)
    reducedMotion.addEventListener('change', restore)
    addEventListener('blur', () => {
      if (manual) {
        drag = null
        settle()
      }
    })
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) requestDraw()
      else restore()
    }).observe(canvas)
    function point(e) {
      const rect = canvas.getBoundingClientRect()
      return [e.clientX - rect.left - rect.width / 2, e.clientY - rect.top - rect.height / 2]
    }
    canvas.onpointerdown = (e) => {
      if (drag || e.button !== 0) return
      takeControl()
      const [x, y] = point(e)
      drag = {
        id: e.pointerId,
        x,
        y,
        rim: Math.hypot(x, y) > canvas.clientHeight * 0.38 || e.shiftKey,
        velocity: new T.Vector3(),
        delta: new T.Vector3(),
        time: performance.now(),
      }
      canvas.setPointerCapture(e.pointerId)
    }
    canvas.onpointermove = (e) => {
      if (!drag || drag.id !== e.pointerId) return
      const [x, y] = point(e),
        k = (2 * Math.PI) / canvas.clientHeight
      const now = performance.now(),
        dt = Math.max(4, now - drag.time)
      const delta = drag.delta
      if (drag.rim || e.shiftKey) {
        const turn = Math.atan2(drag.y * x - drag.x * y, drag.x * x + drag.y * y)
        delta.set(0, 0, turn)
        craft.rotateZ(turn)
      } else {
        delta.set((y - drag.y) * k, (x - drag.x) * k, 0)
        craft.rotateY(delta.y)
        craft.rotateX(delta.x)
      }
      drag.velocity.lerp(delta.multiplyScalar(1000 / dt), 1 - Math.exp(-dt / 32))
      drag.time = now
      drag.x = x
      drag.y = y
      requestDraw()
    }
    canvas.onlostpointercapture = (e) => {
      if (drag?.id === e.pointerId) {
        const release = drag
        drag = null
        settle(release)
      }
    }
    canvas.ondblclick = () => settle()
    canvas.onkeydown = (e) => {
      const key = e.key.toLowerCase()
      const axis = { arrowleft: 'Y', arrowright: 'Y', arrowup: 'X', arrowdown: 'X', q: 'Z', e: 'Z' }[key]
      if (key === 'home') {
        e.preventDefault()
        settle()
        return
      } else if (axis) craft['rotate' + axis](['arrowleft', 'arrowup', 'e'].includes(key) ? -0.1 : 0.1)
      else return
      takeControl()
      e.preventDefault()
      requestDraw()
      timer = setTimeout(settle, 700)
    }
  }
}
setup(document.querySelector('#aircraft'))
setup(document.querySelector('#flying'))
