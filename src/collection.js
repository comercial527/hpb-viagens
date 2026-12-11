import { animate, stagger, scroll } from 'motion'
import { initReveal, smartHeader } from './shared/reveal.js'
import { bindWhatsApp, bindLeadForm } from './shared/contato.js'
import { bindPortalLinks, enterPortal } from './shared/portal.js'

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const EASE = [0.23, 1, 0.32, 1]
const EASE_IO = [0.76, 0, 0.24, 1]

initReveal()
bindWhatsApp()
bindLeadForm(document.querySelector('[data-lead]'), 'Olá! Gostaria de uma curadoria privada da HPB Collection:')
bindPortalLinks()
smartHeader(document.querySelector('[data-hdr]'))
document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()))

/* ---------------- herói: letras que surgem do desfoque ---------------- */
function splitChars(el) {
  const out = []
  const walk = (node) =>
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment()
        n.textContent.split(/(\s+)/).forEach((word) => {
          if (!word) return
          if (/^\s+$/.test(word)) return frag.appendChild(document.createTextNode(' '))
          const w = document.createElement('span')
          w.style.display = 'inline-block'
          w.style.whiteSpace = 'nowrap'
          ;[...word].forEach((c) => {
            const s = document.createElement('span')
            s.className = 'ch'
            s.textContent = c
            w.appendChild(s)
            out.push(s)
          })
          frag.appendChild(w)
        })
        n.replaceWith(frag)
      } else walk(n)
    })
  el.setAttribute('aria-label', el.textContent.trim())
  walk(el)
  ;[...el.children].forEach((c) => c.setAttribute('aria-hidden', 'true'))
  return out
}

const chars = [...document.querySelectorAll('[data-letters]')].flatMap(splitChars)
const heroIn = document.querySelectorAll('[data-chero-in]')
const arch = document.querySelector('[data-chero-arch]')
const archImg = arch?.querySelector('img')

if (!reduce) {
  chars.forEach((c) => Object.assign(c.style, { opacity: 0, filter: 'blur(12px)', transform: 'translateY(30%)' }))
  heroIn.forEach((el) => Object.assign(el.style, { opacity: 0, transform: 'translateY(14px)' }))
  if (arch) arch.style.clipPath = 'inset(100% 0 0 0)'
}

function playHero(delay = 0) {
  if (reduce) return
  const d = delay / 1000
  if (arch) {
    animate(arch, { clipPath: ['inset(100% 0 0 0)', 'inset(0% 0 0 0)'] }, { duration: 1.5, ease: EASE_IO, delay: d })
    animate(archImg, { transform: ['scale(1.3)', 'scale(1)'] }, { duration: 2.2, ease: EASE, delay: d })
  }
  animate(chars, { opacity: [0, 1], filter: ['blur(12px)', 'blur(0px)'], transform: ['translateY(30%)', 'translateY(0%)'] }, { duration: 1.1, ease: EASE, delay: stagger(0.028, { startDelay: d + 0.15 }) })
  animate(heroIn, { opacity: [0, 1], transform: ['translateY(14px)', 'translateY(0px)'] }, { duration: 1, ease: EASE, delay: stagger(0.12, { startDelay: d + 0.7 }) })
}

enterPortal({ onReveal: (ms) => playHero(ms) })

/* paralaxe do arco do herói */
if (!reduce && archImg) {
  scroll(animate(archImg, { transform: ['translateY(0%) scale(1)', 'translateY(8%) scale(1.06)'] }, { ease: 'linear' }), {
    target: document.querySelector('.chero'),
    offset: ['start start', 'end start'],
  })
}

/* avião que cruza a introdução */
const plane = document.querySelector('.cintro__plane')
if (plane && !reduce) {
  scroll(animate(plane, { transform: ['translateX(-120px)', `translateX(${window.innerWidth + 120}px)`] }, { ease: 'linear' }), {
    target: document.querySelector('.cintro'),
    offset: ['start end', 'end start'],
  })
}

/* ---------------- oferta: imagem que acompanha o cursor ---------------- */
const list = document.querySelector('[data-offer]')
const float = document.querySelector('[data-offer-float]')
if (list && float && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const imgs = [...float.querySelectorAll('img')]
  let tx = 0, ty = 0, x = 0, y = 0, vis = false, raf = 0
  const loop = () => {
    x += (tx - x) * 0.14
    y += (ty - y) * 0.14
    const rot = Math.max(-8, Math.min(8, (tx - x) * 0.05))
    float.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${rot}deg) scale(${vis ? 1 : 0.9})`
    if (vis || Math.abs(tx - x) > 0.5) raf = requestAnimationFrame(loop)
    else raf = 0
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(loop) }
  list.addEventListener('pointermove', (e) => {
    tx = e.clientX + 40
    ty = e.clientY
    if (!vis) { x = tx; y = ty }
    kick()
  })
  list.querySelectorAll('li').forEach((li) =>
    li.addEventListener('pointerenter', () => {
      imgs.forEach((im) => im.classList.toggle('is-on', im.dataset.k === li.dataset.pic))
      vis = true
      float.classList.add('is-on')
      kick()
    }),
  )
  list.addEventListener('pointerleave', () => {
    vis = false
    float.classList.remove('is-on')
    kick()
  })
}

/* ---------------- destinos: rolagem vertical vira horizontal ---------------- */
const hs = document.querySelector('[data-hscroll]')
const track = document.querySelector('[data-htrack]')
const bar = document.querySelector('[data-hprogress]')
const pinMQ = window.matchMedia('(min-width: 981px)')
if (hs && track) {
  let distance = 0
  const measure = () => {
    if (!pinMQ.matches || reduce) {
      hs.style.height = ''
      track.style.transform = ''
      hs.classList.add('is-native')
      return
    }
    hs.classList.remove('is-native')
    distance = Math.max(0, track.scrollWidth - window.innerWidth)
    hs.style.height = `${window.innerHeight + distance}px`
  }
  measure()
  window.addEventListener('resize', measure)
  pinMQ.addEventListener?.('change', measure)
  scroll(
    (p) => {
      if (hs.classList.contains('is-native')) return
      track.style.transform = `translate3d(${-distance * p}px, 0, 0)`
      if (bar) bar.style.transform = `scaleX(${p})`
    },
    { target: hs, offset: ['start start', 'end end'] },
  )
}

/* ---------------- jornada: o fio dourado se desenha ---------------- */
const jline = document.querySelector('[data-jline]')
if (jline) {
  if (reduce) jline.style.transform = 'scaleY(1)'
  else
    scroll((p) => (jline.style.transform = `scaleY(${p})`), {
      target: document.querySelector('[data-journey]'),
      offset: ['start 0.7', 'end 0.6'],
    })
}

/* ---------------- momento de marca: zoom lento ---------------- */
const momentImg = document.querySelector('.moment__img img')
if (momentImg && !reduce) {
  scroll(animate(momentImg, { transform: ['scale(1.18)', 'scale(1)'] }, { ease: 'linear' }), {
    target: document.querySelector('.moment'),
    offset: ['start end', 'end start'],
  })
}
