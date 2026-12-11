/*
 * Portal — a transição entre as duas identidades (HPB Viagens ⇄ HPB Collection).
 *
 * Saída: um véu (preto ou claro) se abre em círculo a partir do ponto clicado,
 * a estrela da Collection gira e voa para o centro, a marca de destino surge
 * nítida e só então a navegação acontece.
 * Entrada: a nova página nasce coberta pelo mesmo véu (classe .portal-in aplicada
 * no <head>), a marca se despede e o véu sobe como uma cortina revelando o herói.
 */

const KEY = 'hpb-portal'
const EASE_IO = 'cubic-bezier(0.76, 0, 0.24, 1)'
const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)'
// abre rápido (resposta imediata ao clique) e desacelera longamente
const EASE_OPEN = 'cubic-bezier(0.5, 0, 0.15, 1)'
const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const finished = (a) => a.finished.catch(() => {})

function prefetch(url) {
  if (prefetch.done?.has(url)) return
  prefetch.done ??= new Set()
  prefetch.done.add(url)
  const l = document.createElement('link')
  l.rel = 'prefetch'
  l.href = url
  document.head.appendChild(l)
}

/** Distância vertical (px) do centro da tela até o ponto acima da marca onde a estrela pousa. */
function starOffset(portal) {
  const mark = portal.querySelector('.portal__mark')
  const h = mark?.offsetHeight || 120
  return -(h / 2 + Math.max(28, Math.min(window.innerHeight * 0.06, 56)))
}

/** Liga os links [data-portal="dark|light"] à transição de saída. */
export function bindPortalLinks() {
  const out = document.querySelector('.portal--out')
  if (!out) return
  const links = document.querySelectorAll('a[data-portal]')
  links.forEach((a) => {
    const warm = () => prefetch(a.href)
    a.addEventListener('pointerenter', warm, { once: true })
    a.addEventListener('focus', warm, { once: true })
    a.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      const x = e.clientX || window.innerWidth / 2
      const y = e.clientY || window.innerHeight / 2
      leave(out, a.href, a.dataset.portal, x, y)
    })
  })
  // aquece a outra página quando o navegador estiver ocioso
  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 2500))
  idle(() => links[0] && prefetch(links[0].href))
}

async function leave(portal, href, tone, x, y) {
  if (leave.busy) return
  leave.busy = true
  document.documentElement.classList.add('portal-leaving')
  try { sessionStorage.setItem(KEY, tone) } catch {}

  const veil = portal.querySelector('.portal__veil')
  const mark = portal.querySelector('.portal__mark')
  const star = portal.querySelector('.portal__star')
  const page = document.querySelector('.page')
  portal.classList.add('is-active')

  if (reduce()) {
    await finished(portal.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, fill: 'both' }))
    window.location.href = href
    return
  }

  const W = window.innerWidth
  const H = window.innerHeight
  const R = Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) + 40
  const cx = W / 2
  const cy = H / 2

  if (page) page.style.transformOrigin = `${x}px ${y + window.scrollY}px`
  const starY = starOffset(portal)
  page?.animate(
    [
      { transform: 'scale(1)', opacity: 1 },
      { transform: 'scale(0.94)', opacity: 0.4 },
    ],
    { duration: 1000, easing: EASE_IO, fill: 'forwards' },
  )

  const v = veil.animate(
    [{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${R}px at ${x}px ${y}px)` }],
    { duration: 900, delay: 50, easing: EASE_OPEN, fill: 'both' },
  )

  // a estrela nasce no clique, gira, cresce e viaja até o centro, acima da marca
  const sx = x - cx
  const sy = y - cy
  star.animate(
    [
      { transform: `translate(${sx}px, ${sy}px) scale(0.2) rotate(-135deg)`, opacity: 0 },
      { transform: `translate(${sx}px, ${sy}px) scale(1.6) rotate(0deg)`, opacity: 1, offset: 0.3 },
      { transform: `translate(0px, ${starY}px) scale(0.5) rotate(90deg)`, opacity: 1 },
    ],
    { duration: 1050, easing: EASE_IO, fill: 'both' },
  )

  mark.animate(
    [
      { opacity: 0, transform: 'translateY(14px) scale(1.06)', filter: 'blur(12px)' },
      { opacity: 1, transform: 'translateY(0) scale(1)', filter: 'blur(0px)' },
    ],
    { duration: 650, delay: 520, easing: EASE_OUT, fill: 'both' },
  )

  await finished(v)
  await wait(380)
  window.location.href = href
}

/** Entrada: se a página chegou pelo portal, revela-a. Resolve quando o véu começa a subir. */
export async function enterPortal({ onReveal } = {}) {
  const html = document.documentElement
  const portal = document.querySelector('.portal--in')
  if (!html.classList.contains('portal-in') || !portal) {
    onReveal?.(0)
    return
  }
  try { sessionStorage.removeItem(KEY) } catch {}

  const veil = portal.querySelector('.portal__veil')
  const mark = portal.querySelector('.portal__mark')
  const star = portal.querySelector('.portal__star')

  // espera a imagem do herói decodificar (no máximo 700ms) para revelar algo pronto
  const hero = document.querySelector('[data-hero-img]')
  const ready = Promise.race([hero?.decode?.().catch(() => {}) ?? Promise.resolve(), wait(700)])

  // abertura do site: a estrela gira até o lugar e a marca surge do desfoque antes da cortina subir
  if (html.classList.contains('portal-intro') && !reduce()) {
    const sy = starOffset(portal)
    star.animate(
      [
        { transform: 'translate(0px, 60px) scale(0.2) rotate(-135deg)', opacity: 0 },
        { transform: 'translate(0px, 20px) scale(1.4) rotate(0deg)', opacity: 1, offset: 0.4 },
        { transform: `translate(0px, ${sy}px) scale(0.5) rotate(90deg)`, opacity: 1 },
      ],
      { duration: 950, easing: EASE_IO, fill: 'both' },
    )
    await finished(
      mark.animate(
        [
          { opacity: 0, transform: 'translateY(14px) scale(1.06)', filter: 'blur(12px)' },
          { opacity: 1, transform: 'translateY(0) scale(1)', filter: 'blur(0px)' },
        ],
        { duration: 700, delay: 320, easing: EASE_OUT, fill: 'both' },
      ),
    )
    await wait(260)
  }
  await ready

  if (reduce()) {
    onReveal?.(0)
    await finished(portal.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'both' }))
    html.classList.remove('portal-in', 'portal-intro')
    return
  }

  mark.animate(
    [
      { opacity: 1, transform: 'translateY(0)', filter: 'blur(0px)' },
      { opacity: 0, transform: 'translateY(-18px)', filter: 'blur(8px)' },
    ],
    { duration: 520, easing: EASE_OUT, fill: 'both' },
  )
  const starY = starOffset(portal)
  star.animate(
    [
      { transform: `translate(0px, ${starY}px) scale(0.5) rotate(90deg)`, opacity: 1 },
      { transform: `translate(0px, ${starY}px) scale(0) rotate(270deg)`, opacity: 0 },
    ],
    { duration: 640, easing: EASE_IO, fill: 'both' },
  )
  const lift = veil.animate([{ clipPath: 'inset(0 0 0% 0)' }, { clipPath: 'inset(0 0 100% 0)' }], {
    duration: 1000,
    delay: 300,
    easing: EASE_IO,
    fill: 'both',
  })
  setTimeout(() => onReveal?.(380), 300)
  await finished(lift)
  html.classList.remove('portal-in', 'portal-intro')
}

// Voltar pelo histórico (bfcache) não pode encontrar a página coberta.
window.addEventListener('pageshow', (e) => {
  if (!e.persisted) return
  leave.busy = false
  document.documentElement.classList.remove('portal-leaving', 'portal-in', 'portal-intro')
  document.querySelectorAll('.portal').forEach((p) => {
    p.classList.remove('is-active')
    p.getAnimations({ subtree: true }).forEach((a) => a.cancel())
  })
  document.querySelector('.page')?.getAnimations().forEach((a) => a.cancel())
})
