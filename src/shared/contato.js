// Dados de contato oficiais (apresentação institucional + site atual da HPB).
export const CONTATO = {
  whatsapp: '5571996328026',
  whatsappLabel: '(71) 99632-8026',
  telefone: '+557133741230',
  telefoneLabel: '(71) 3374-1230',
  email: 'contato@hpbviagens.com.br',
  instagram: 'https://www.instagram.com/hpbviagens/',
  newsletter: 'https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7463578209641689088',
  endereco:
    'Av. Tancredo Neves, 1632, Edf. Salvador Trade Center, Torre Sul, Salas 1109–1111, Caminho das Árvores, Salvador – BA, CEP 41820-020',
}

export function waLink(texto) {
  return `https://wa.me/${CONTATO.whatsapp}?text=${encodeURIComponent(texto)}`
}

/** Liga todos os [data-wa="mensagem"] ao WhatsApp com a mensagem pronta. */
export function bindWhatsApp(root = document) {
  root.querySelectorAll('[data-wa]').forEach((a) => {
    a.href = waLink(a.dataset.wa || 'Olá, equipe HPB! Gostaria de planejar uma viagem.')
    a.target = '_blank'
    a.rel = 'noopener'
  })
}

/**
 * Formulário que monta a mensagem e abre o WhatsApp (sem backend).
 * Cada campo com [name] entra na mensagem com o rótulo do seu <label>.
 */
export function bindLeadForm(form, prefixo) {
  if (!form) return
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    if (!form.reportValidity()) return
    const linhas = [prefixo]
    form.querySelectorAll('[name]').forEach((el) => {
      const v = (el.type === 'radio' || el.type === 'checkbox') && !el.checked ? '' : el.value.trim()
      if (!v) return
      const label = el.closest('label')?.querySelector('.lbl')?.textContent?.trim() || el.name
      linhas.push(`• ${label}: ${v}`)
    })
    window.open(waLink(linhas.join('\n')), '_blank', 'noopener')
    form.classList.add('is-sent')
  })
}
