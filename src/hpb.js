import { animate, stagger, scroll } from 'motion'
import { initReveal, splitWords, smartHeader } from './shared/reveal.js'
import { bindWhatsApp, bindLeadForm } from './shared/contato.js'
import { bindPortalLinks, enterPortal } from './shared/portal.js'

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const EASE = [0.23, 1, 0.32, 1]
const EASE_IO = [0.76, 0, 0.24, 1]

initReveal()
bindWhatsApp()
bindLeadForm(document.querySelector('[data-lead]'), 'Olá, equipe HPB! Vim pelo site e quero montar uma experiência:')
bindPortalLinks()
smartHeader(document.querySelector('[data-hdr]'))
document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()))

/* ---------------- herói: entrada coreografada ---------------- */
const words = [...document.querySelectorAll('.hero__title [data-split]')].flatMap((el) => splitWords(el))
const heroIn = document.querySelectorAll('[data-hero-in]')
const heroPhoto = document.querySelector('[data-hero-photo]')
const heroImg = heroPhoto?.querySelector('img')
const pass = document.querySelector('[data-hero-pass]')
const route = document.querySelector('.route-line')
const dots = document.querySelectorAll('.route-dot')

if (!reduce) {
  words.forEach((w) => (w.firstChild.style.transform = 'translateY(110%)'))
  heroIn.forEach((el) => Object.assign(el.style, { opacity: 0, transform: 'translateY(16px)' }))
  if (heroPhoto) heroPhoto.style.clipPath = 'inset(100% 0 0 0)'
  if (pass) Object.assign(pass.style, { opacity: 0, transform: 'translateY(30px) rotate(-4deg)' })
  if (route) route.style.opacity = 0
  dots.forEach((el) => (el.style.opacity = 0))
}

function playHero(delay = 0) {
  if (reduce) return
  const d = delay / 1000
  animate(words.map((w) => w.firstChild), { transform: ['translateY(110%)', 'translateY(0%)'] }, { duration: 1, ease: EASE, delay: stagger(0.07, { startDelay: d + 0.05 }) })
  animate(heroIn[0], { opacity: [0, 1], transform: ['translateY(16px)', 'none'] }, { duration: 0.8, ease: EASE, delay: d })
  animate([...heroIn].slice(1), { opacity: [0, 1], transform: ['translateY(16px)', 'none'] }, { duration: 0.9, ease: EASE, delay: stagger(0.1, { startDelay: d + 0.45 }) })
  if (heroPhoto) {
    animate(heroPhoto, { clipPath: ['inset(100% 0 0 0)', 'inset(0% 0 0 0)'] }, { duration: 1.3, ease: EASE_IO, delay: d + 0.1 })
    animate(heroImg, { transform: ['scale(1.25)', 'scale(1)'] }, { duration: 1.8, ease: EASE, delay: d + 0.1 })
  }
  if (pass) animate(pass, { opacity: [0, 1], transform: ['translateY(30px) rotate(-4deg)', 'translateY(0px) rotate(-2deg)'] }, { duration: 1.1, ease: EASE, delay: d + 0.75 })
  if (route) animate(route, { opacity: [0, 0.8], strokeDashoffset: [120, 0] }, { duration: 1.4, ease: EASE, delay: d + 0.9 })
  if (dots.length) animate(dots, { opacity: [0, 1], transform: ['scale(0.4)', 'scale(1)'] }, { duration: 0.6, ease: EASE, delay: stagger(0.9, { startDelay: d + 0.8 }) })
  setTimeout(startFlap, delay + 1900)
}

enterPortal({ onReveal: (ms) => playHero(ms) })

/* ---------------- cartão de embarque: destinos trocando ---------------- */
const DESTINOS = [
  ['REC', 'Porto de Galinhas'],
  ['MAD', 'Madrid'],
  ['FCO', 'Roma'],
  ['NAV', 'Capadócia'],
  ['VCE', 'Veneza'],
  ['CDG', 'Paris'],
]
const flapCode = document.querySelector('[data-flap-code]')
const flapCity = document.querySelector('[data-flap-city]')
const LETRAS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
let flapI = 0
let flapTimer
function scramble(el, target, dur = 700) {
  const start = performance.now()
  const tick = (t) => {
    const p = Math.min(1, (t - start) / dur)
    const fixed = Math.floor(p * target.length)
    el.textContent = target
      .split('')
      .map((c, i) => (i < fixed || c === ' ' ? c : LETRAS[(Math.random() * 26) | 0]))
      .join('')
    if (p < 1) requestAnimationFrame(tick)
    else el.textContent = target
  }
  requestAnimationFrame(tick)
}
function startFlap() {
  if (reduce || !flapCode || flapTimer) return
  flapTimer = setInterval(() => {
    if (document.hidden) return
    flapI = (flapI + 1) % DESTINOS.length
    const [code, city] = DESTINOS[flapI]
    scramble(flapCode, code, 650)
    animate(flapCity, { opacity: [1, 0], transform: ['translateY(0)', 'translateY(-6px)'] }, { duration: 0.2 }).then(() => {
      flapCity.textContent = city
      animate(flapCity, { opacity: [0, 1], transform: ['translateY(6px)', 'translateY(0)'] }, { duration: 0.35, ease: EASE })
    })
  }, 3200)
}

/* paralaxe sutil na foto do herói */
if (!reduce && heroImg) {
  scroll(animate(heroImg.parentElement, { transform: ['translateY(0px)', 'translateY(60px)'] }, { ease: 'linear' }), {
    target: document.querySelector('.hero'),
    offset: ['start start', 'end start'],
  })
}

/* ---------------- menu mobile ---------------- */
const burger = document.querySelector('[data-burger]')
const menu = document.querySelector('[data-menu]')
function setMenu(open) {
  document.documentElement.classList.toggle('menu-open', open)
  burger.setAttribute('aria-expanded', String(open))
  burger.querySelector('.sr-only').textContent = open ? 'Fechar menu' : 'Abrir menu'
}
burger?.addEventListener('click', () => setMenu(!document.documentElement.classList.contains('menu-open')))
menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => { if (!a.dataset.portal) setMenu(false) }))
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false) })

/* navegação: marca a seção atual */
const navLinks = [...document.querySelectorAll('.hdr__nav a')]
const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean)
const navIO = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return
      navLinks.forEach((a) => a.classList.toggle('is-current', a.getAttribute('href') === `#${e.target.id}`))
    })
  },
  { rootMargin: '-45% 0px -50% 0px' },
)
sections.forEach((s) => navIO.observe(s))

/* ---------------- propósito: palco fixado, uma ideia por vez ---------------- */
const purpose = document.querySelector('[data-purpose]')
if (purpose) {
  const items = [...purpose.querySelectorAll('.purpose__list li')]
  const pics = [...purpose.querySelectorAll('.purpose__frame img')]
  const cap = purpose.querySelector('[data-purpose-cap]')
  const bar = purpose.querySelector('[data-purpose-bar]')
  const CAPS = ['Itália · grupo HPB em Milão', 'Congresso Nacional das APAEs · agência oficial', 'França · grupo HPB em Versalhes']
  const desk = window.matchMedia('(min-width: 981px)')
  let cur = 0
  const set = (i) => {
    if (i === cur) return
    cur = i
    items.forEach((li, k) => li.classList.toggle('is-on', k === i))
    pics.forEach((im, k) => im.classList.toggle('is-on', k === i))
    if (cap) {
      cap.textContent = CAPS[i]
      if (!reduce) animate(cap, { opacity: [0, 1], transform: ['translateY(6px)', 'translateY(0px)'] }, { duration: 0.5, ease: EASE })
    }
  }
  const mode = () => {
    const pin = desk.matches && !reduce
    purpose.classList.toggle('is-pinned', pin)
    if (!pin) items.forEach((li) => li.classList.add('is-on'))
    else items.forEach((li, k) => li.classList.toggle('is-on', k === cur))
  }
  mode()
  desk.addEventListener?.('change', mode)
  scroll(
    (p) => {
      if (!purpose.classList.contains('is-pinned')) return
      set(Math.min(items.length - 1, Math.floor(p * items.length * 1.05)))
      if (bar) bar.style.transform = `scaleX(${p})`
    },
    { target: purpose, offset: ['start start', 'end end'] },
  )
  const star = purpose.querySelector('.purpose__star')
  if (star && !reduce)
    scroll(animate(star, { transform: ['rotate(0deg) scale(0.9)', 'rotate(90deg) scale(1.05)'] }, { ease: 'linear' }), {
      target: purpose,
      offset: ['start end', 'end start'],
    })
}

/* ---------------- frentes: cartões que recuam ao empilhar ---------------- */
const fronts = [...document.querySelectorAll('.front')]
if (!reduce)
  fronts.forEach((card, i) => {
    const next = fronts[i + 1]
    if (!next) return
    scroll(
      (p) => {
        card.style.transform = `scale(${1 - p * 0.05})`
        card.style.setProperty('--dim', (p * 0.18).toFixed(3))
      },
      { target: next, offset: ['start end', 'start 0.25'] },
    )
  })

/* ---------------- serviços: alternância Viagens / Eventos ---------------- */
const seg = document.querySelector('[data-seg]')
if (seg) {
  const tabs = [...seg.querySelectorAll('[role=tab]')]
  const select = (idx, focus) => {
    seg.dataset.active = String(idx)
    tabs.forEach((t, i) => {
      const on = i === idx
      t.setAttribute('aria-selected', String(on))
      t.tabIndex = on ? 0 : -1
      const panel = document.getElementById(t.getAttribute('aria-controls'))
      panel.hidden = !on
      if (on) {
        panel.querySelectorAll('li').forEach((li, k) => li.style.setProperty('--k', k))
        panel.classList.remove('is-entering')
        void panel.offsetWidth
        panel.classList.add('is-entering')
      }
    })
    if (focus) tabs[idx].focus()
  }
  tabs.forEach((t, i) => t.addEventListener('click', () => select(i)))
  seg.addEventListener('keydown', (e) => {
    const cur = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true')
    if (e.key === 'ArrowRight') select((cur + 1) % tabs.length, true)
    if (e.key === 'ArrowLeft') select((cur - 1 + tabs.length) % tabs.length, true)
  })
}

/* ---------------- destinos: datas vencidas viram "sob consulta" ---------------- */
const hoje = new Date()
hoje.setHours(0, 0, 0, 0)
document.querySelectorAll('.dest[data-start]').forEach((card) => {
  const inicio = new Date(`${card.dataset.start}T00:00:00`)
  if (inicio > hoje) return
  const when = card.querySelector('[data-when] dd')
  if (when) when.textContent = 'Novas datas sob consulta'
  const price = card.querySelector('[data-price]')
  if (price) price.innerHTML = '<span>Valores</span><strong>sob consulta</strong>'
  const cta = card.querySelector('[data-wa]')
  if (cta) {
    cta.textContent = 'Pedir proposta'
    cta.dataset.wa = `Olá, equipe HPB! Quero uma proposta para ${card.dataset.name}.`
  }
})
bindWhatsApp(document.querySelector('[data-dests]'))

/* trilho de destinos: botões + arrastar com mouse */
const rail = document.querySelector('[data-dests]')
if (rail) {
  const prev = document.querySelector('[data-dests-prev]')
  const next = document.querySelector('[data-dests-next]')
  const step = () => (rail.querySelector('.dest')?.offsetWidth || 400) + 20
  prev?.addEventListener('click', () => rail.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }))
  next?.addEventListener('click', () => rail.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }))
  const sync = () => {
    if (prev) prev.disabled = rail.scrollLeft < 8
    if (next) next.disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8
  }
  rail.addEventListener('scroll', sync, { passive: true })
  sync()

  let down = null
  rail.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    down = { x: e.clientX, left: rail.scrollLeft, moved: false }
  })
  window.addEventListener('pointermove', (e) => {
    if (!down) return
    const dx = e.clientX - down.x
    if (!down.moved && Math.abs(dx) > 6) {
      down.moved = true
      rail.classList.add('is-dragging')
    }
    if (down.moved) rail.scrollLeft = down.left - dx
  })
  window.addEventListener('pointerup', () => {
    if (!down) return
    const moved = down.moved
    down = null
    if (!moved) return
    rail.classList.remove('is-dragging')
    // encaixa no cartão mais próximo
    const w = step()
    const target = Math.round(rail.scrollLeft / w) * w
    rail.scrollTo({ left: target, behavior: 'smooth' })
  })
}

/* ---------------- cases: abas com troca coreografada ---------------- */
const casesUI = document.querySelector('[data-cases]')
if (casesUI) {
  const tabs = [...casesUI.querySelectorAll('[role=tab]')]
  const select = (idx, focus) => {
    tabs.forEach((t, i) => {
      const on = i === idx
      const panel = document.getElementById(t.getAttribute('aria-controls'))
      if (on && t.getAttribute('aria-selected') === 'true') return
      t.setAttribute('aria-selected', String(on))
      t.tabIndex = on ? 0 : -1
      panel.hidden = !on
      panel.classList.toggle('is-active', on)
      if (on) {
        panel.classList.remove('is-entering')
        void panel.offsetWidth
        panel.classList.add('is-entering')
        // aba visível no trilho mobile
        t.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' })
      }
    })
    if (focus) tabs[idx].focus({ preventScroll: true })
  }
  tabs.forEach((t, i) => t.addEventListener('click', () => select(i)))
  casesUI.querySelector('[role=tablist]').addEventListener('keydown', (e) => {
    const cur = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true')
    const fwd = e.key === 'ArrowDown' || e.key === 'ArrowRight'
    const back = e.key === 'ArrowUp' || e.key === 'ArrowLeft'
    if (!fwd && !back) return
    e.preventDefault()
    select((cur + (fwd ? 1 : -1) + tabs.length) % tabs.length, true)
  })
}

/* ---------------- avaliações: faixas contínuas (conteúdo duplicado para o laço) ---------------- */
if (!reduce) {
  document.querySelectorAll('[data-marquee-track]').forEach((track) => {
    ;[...track.children].forEach((c) => {
      const k = c.cloneNode(true)
      k.setAttribute('aria-hidden', 'true')
      k.querySelectorAll('a, button').forEach((el) => el.setAttribute('tabindex', '-1'))
      if (k.matches('a')) k.setAttribute('tabindex', '-1')
      track.appendChild(k)
    })
    bindWhatsApp(track)
  })
}

/* ---------------- WhatsApp flutuante aparece depois do herói ---------------- */
const fab = document.querySelector('.wa-float')
const heroEl = document.querySelector('.hero')
const contactEl = document.querySelector('#contato')
if (fab && heroEl) {
  // some no herói (já há CTA) e na seção de contato/rodapé (o formulário já é o WhatsApp)
  const seen = new Map()
  const sync = () => fab.classList.toggle('is-on', ![...seen.values()].some(Boolean))
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => seen.set(e.target, e.isIntersecting))
    sync()
  }, { threshold: 0.08 })
  io.observe(heroEl)
  if (contactEl) io.observe(contactEl)
  const ftr = document.querySelector('.ftr')
  if (ftr) io.observe(ftr)
}
