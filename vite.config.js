import { defineConfig } from 'vite'
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(fileURLToPath(import.meta.url))
const meta = JSON.parse(readFileSync(resolve(root, 'src/img-meta.json'), 'utf8'))

/**
 * Pequenas macros de HTML, resolvidas no build:
 *   <!--svg:nome class="x"-->   -> SVG da marca inline (public/brand/nome.svg), herda currentColor
 *   <!--icon:nome-->            -> ícone de linha (lucide-static) inline
 *   <img data-img="nome" ...>   -> src/srcset/width/height a partir de src/img-meta.json
 */
function htmlMacros() {
  const svg = (name, cls) => {
    let s = readFileSync(resolve(root, 'public/brand', `${name}.svg`), 'utf8')
    s = s.replace('<svg ', `<svg focusable="false"${cls ? ` class="${cls}"` : ''} `)
    return s
  }
  const icon = (name) => {
    let s = readFileSync(resolve(root, 'node_modules/lucide-static/icons', `${name}.svg`), 'utf8')
    s = s.replace(/<!--[\s\S]*?-->/g, '').replace(/\s*\n\s*/g, ' ')
    s = s.replace(/class="[^"]*"/, 'class="i" aria-hidden="true" focusable="false"')
    return s.trim()
  }
  const img = (attrs, name) => {
    const m = meta[name]
    if (!m) throw new Error(`imagem desconhecida: ${name}`)
    const sizes = [...m.sizes].sort((a, b) => a - b)
    const big = sizes[sizes.length - 1]
    const h = Math.round((m.h * big) / m.w)
    const srcset = sizes.map((w) => `/img/${name}-${w}.webp ${w}w`).join(', ')
    const eager = /\sdata-eager\b/.test(attrs)
    attrs = attrs.replace(/\sdata-eager\b/, '')
    const loading = eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'
    const sizesAttr = /\ssizes=/.test(attrs) ? '' : ' sizes="100vw"'
    return `<img${attrs} src="/img/${name}-${big}.webp" srcset="${srcset}"${sizesAttr} width="${big}" height="${h}" ${loading} decoding="async">`
  }
  // fitas com o traço da logo HPB (haste + laço + travessão do "H"), em escala gigante.
  // Regra: as duas pontas de cada fita ficam FORA do viewBox — a fita sempre entra e sai
  // pelas bordas da seção/tela, nunca fica com ponta solta.
  const ORN = {
    // "H" da logo: a haste entra pelo topo, faz o laço e o travessão sai pela direita
    h: {
      vb: '0 0 900 800', w: 120,
      d: 'M 300 -150 C 320 60, 350 200, 350 330 C 350 560, 270 690, 160 690 C 70 690, 40 620, 40 550 C 40 410, 190 345, 360 330 C 520 316, 720 312, 1050 340',
    },
    // gancho: entra pela esquerda, laço, volta e sai pela esquerda
    gancho: {
      vb: '0 0 760 1100', w: 150,
      d: 'M -200 170 C 200 120, 590 210, 610 500 C 625 720, 470 850, 330 820 C 180 790, 170 590, 330 545 C 520 492, 690 680, 600 870 C 520 1030, 220 1060, -200 1020',
    },
    // faixa: atravessa a tela da esquerda para a direita com um laço
    faixa: {
      vb: '0 0 1600 420', w: 80,
      d: 'M -150 330 C 400 360, 900 330, 1130 240 C 1320 165, 1370 50, 1270 36 C 1170 22, 1120 140, 1196 218 C 1290 315, 1480 330, 1750 290',
    },
  }
  const orn = (name, cls) => {
    const o = ORN[name]
    if (!o) throw new Error(`ornamento desconhecido: ${name}`)
    return `<svg class="orn${cls ? ` ${cls}` : ''}" viewBox="${o.vb}" aria-hidden="true" focusable="false"><path class="orn__band" pathLength="1" stroke-width="${o.w}" d="${o.d}"/></svg>`
  }
  return {
    name: 'hpb-html-macros',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html
          .replace(/<!--svg:([\w-]+)(?:\s+class="([^"]*)")?-->/g, (_, n, c) => svg(n, c))
          .replace(/<!--icon:([\w-]+)-->/g, (_, n) => icon(n))
          .replace(/<!--orn:([\w-]+)(?:\s+class="([^"]*)")?-->/g, (_, n, c) => orn(n, c))
          .replace(/<img\b([^>]*?)\sdata-img="([\w-]+)"([^>]*?)\/?>/g, (_, a, n, b) => img(`${a}${b}`, n))
      },
    },
  }
}

export default defineConfig({
  plugins: [htmlMacros()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        collection: resolve(root, 'collection/index.html'),
        // páginas de destino da Collection (geradas por scripts/destinos.mjs)
        ...Object.fromEntries(
          readdirSync(resolve(root, 'collection'), { withFileTypes: true })
            .filter((d) => d.isDirectory() && existsSync(resolve(root, 'collection', d.name, 'index.html')))
            .map((d) => [`col-${d.name}`, resolve(root, 'collection', d.name, 'index.html')]),
        ),
      },
    },
  },
})
