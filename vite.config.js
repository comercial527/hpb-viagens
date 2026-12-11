import { defineConfig } from 'vite'
import { readFileSync } from 'node:fs'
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
  return {
    name: 'hpb-html-macros',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html
          .replace(/<!--svg:([\w-]+)(?:\s+class="([^"]*)")?-->/g, (_, n, c) => svg(n, c))
          .replace(/<!--icon:([\w-]+)-->/g, (_, n) => icon(n))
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
      },
    },
  },
})
