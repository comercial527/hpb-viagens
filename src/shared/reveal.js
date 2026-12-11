/** Revela [data-reveal] ao entrar na tela. Filhos de [data-stagger] ganham atraso escalonado. */
export function initReveal(root = document) {
  document.documentElement.classList.add('js')
  root.querySelectorAll('[data-stagger]').forEach((group) => {
    const step = Number(group.dataset.stagger) || 70
    const base = Number(group.dataset.staggerBase) || 0
    group.querySelectorAll(':scope > [data-reveal]').forEach((el, i) => {
      el.style.setProperty('--d', `${base + i * step}ms`)
    })
  })
  const els = root.querySelectorAll('[data-reveal]')
  const orns = root.querySelectorAll('.orn')
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-in'))
    orns.forEach((el) => el.classList.add('is-in'))
    return
  }
  // fitas ornamentais: desenham quando boa parte delas entra na tela
  const ornIO = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return
      e.target.classList.add('is-in')
      ornIO.unobserve(e.target)
    }),
    { threshold: 0.3 },
  )
  orns.forEach((el) => ornIO.observe(el))
  // Elementos com clip-path totalmente fechado não "intersectam" para o observer:
  // nesses casos observamos o pai (sem recorte) e revelamos o filho.
  const proxy = new Map()
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return
        ;(proxy.get(e.target) || [e.target]).forEach((el) => el.classList.add('is-in'))
        io.unobserve(e.target)
      })
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.01 },
  )
  els.forEach((el) => {
    if (el.dataset.reveal === 'clip' && el.parentElement) {
      const host = el.parentElement
      if (!proxy.has(host)) proxy.set(host, [])
      proxy.get(host).push(el)
      io.observe(host)
    } else io.observe(el)
  })
}

/** Divide o texto de um elemento em palavras (mantendo <em>, <strong>, <br>) para animar. */
export function splitWords(el) {
  const out = []
  const walk = (node) => {
    ;[...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment()
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return
          if (/^\s+$/.test(part)) return frag.appendChild(document.createTextNode(part))
          const w = document.createElement('span')
          w.className = 'w'
          const inner = document.createElement('span')
          inner.className = 'wi'
          inner.textContent = part
          w.appendChild(inner)
          frag.appendChild(w)
          out.push(w)
        })
        n.replaceWith(frag)
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n)
    })
  }
  walk(el)
  return out
}

/** Cabeçalho que some ao rolar para baixo e volta ao rolar para cima. */
export function smartHeader(header, { solidAfter = 80 } = {}) {
  if (!header) return
  let last = window.scrollY
  let ticking = false
  const update = () => {
    const y = window.scrollY
    header.classList.toggle('is-solid', y > solidAfter)
    const menuOpen = document.documentElement.classList.contains('menu-open')
    if (!menuOpen) header.classList.toggle('is-hidden', y > last && y > 400)
    last = y
    ticking = false
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true }
  }, { passive: true })
  update()
}
