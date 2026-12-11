# Gera as páginas de destino da HPB Collection: collection/<slug>/index.html
# Uso: python3 scripts/destinos.py   (depois: npx vite build)
# O conteúdo de cada destino fica no dicionário DEST abaixo; edite aqui e gere de novo.
from pathlib import Path
from html import escape

ROOT = Path(__file__).resolve().parent.parent

DEST = [
    dict(
        slug='maldivas', nome='Maldivas', title='Maldivas',
        crumb='Oceano Índico · República das Maldivas',
        sub='Mais de mil ilhas de coral espalhadas pelo Índico — e a sensação de ter uma delas só para você.',
        hero='dm-maldivas-hero', hero_alt='Vista aérea de villas sobre a água em um atol das Maldivas', hero_pos='50% 55%',
        facts=[('Melhor época', 'Dezembro a abril'), ('Chegada', 'Aeroporto de Velana, Malé'), ('Traslado', 'Hidroavião ou lancha'), ('Fuso', '+8 h em relação a Brasília')],
        big='Nas Maldivas, cada resort ocupa a sua própria ilha. A HPB Collection escolhe com você o atol, a villa e o ritmo — <em>do primeiro voo ao último pôr do sol.</em>',
        side=['Villas sobre a água ou à beira da areia, jantares na praia, mergulho nos recifes e um concierge dedicado: a viagem é desenhada em torno do que você quer sentir.',
              'Ideal para lua de mel, celebrações e viagens em família com <b>privacidade absoluta</b>.'],
        side_img='dm-maldivas-2', side_alt='Píer de madeira levando às villas sobre a lagoa',
        exp=[('Villa sobre a água', 'Acordar com o oceano sob os pés, com deck e acesso direto à lagoa.'),
             ('Chegada de hidroavião', 'O traslado já faz parte da viagem: o atol visto do alto, em tons de turquesa.'),
             ('Recifes de coral', 'Snorkel e mergulho entre raias, tartarugas e peixes tropicais, com guias especializados.'),
             ('Jantar na areia', 'Mesa posta à beira-mar, sob as estrelas, com menu pensado para a ocasião.')],
        when='A estação seca, de dezembro a abril, concentra mar calmo e céu aberto. De maio a novembro, a monção traz pancadas de chuva rápidas — e condições mais flexíveis de reserva.',
        areas=[('Malé Norte', 'Perto do aeroporto, com traslados curtos de lancha.'),
               ('Malé Sul', 'Resorts reservados e boa vida marinha.'),
               ('Atol Baa', 'Reserva da Biosfera da UNESCO, famosa pelas raias-manta.'),
               ('Atol Ari', 'Encontros com tubarões-baleia ao longo do ano.')],
        gal=[('dm-maldivas-1', 'Villas sobre a água vistas do alto'), ('dm-maldivas-4', 'Hidroavião pousado diante de uma praia de areia branca'),
             ('dm-maldivas-5', 'Coqueiros inclinados sobre a praia, com villas ao fundo'), ('dm-maldivas-3', 'Banco de areia e villa isolada no atol')],
        gal_note='Imagens ilustrativas do destino.',
    ),
    dict(
        slug='santorini', nome='Santorini', title='Santorini',
        crumb='Grécia · Ilhas Cíclades',
        sub='Casas brancas na borda da caldeira de um vulcão, cúpulas azuis e o pôr do sol mais famoso do Egeu.',
        hero='dm-santorini-hero', hero_alt='Casas brancas de Oia, em Santorini, sobre a caldeira ao entardecer', hero_pos='50% 50%',
        facts=[('Melhor época', 'Maio–junho e setembro–outubro'), ('Chegada', 'Voo via Atenas'), ('Onde ficar', 'Oia, Imerovigli ou Fira'), ('Fuso', '+5 a 6 h em relação a Brasília')],
        big='Santorini é a borda de uma caldeira vulcânica sobre o mar. A HPB Collection escolhe a suíte voltada para a caldeira e reserva <em>o pôr do sol na melhor mesa da ilha.</em>',
        side=['Vinícolas de Assyrtiko, praias de areia vulcânica e catamarã até as fontes termais — no tempo certo, longe das multidões.',
              'Combina com Atenas, Mykonos ou Milos em um roteiro pelas <b>ilhas gregas</b>.'],
        side_img='dm-santorini-3', side_alt='Varanda branca com vista para a caldeira de Santorini',
        exp=[('Pôr do sol em Oia', 'O momento mais esperado da ilha, visto de um terraço reservado.'),
             ('Catamarã na caldeira', 'Navegação ao entardecer com parada nas fontes termais de Palea Kameni.'),
             ('Vinhos vulcânicos', 'Degustação do Assyrtiko, de videiras trançadas rentes ao solo para resistir ao vento.'),
             ('Suíte na caldeira', 'Piscina privativa e o Egeu inteiro na varanda.')],
        when='Maio, junho, setembro e outubro reúnem clima agradável e mar quente com menos movimento. Julho e agosto são o auge da temporada — vale reservar com antecedência.',
        areas=[('Oia', 'O pôr do sol mais célebre e as vielas mais fotografadas.'),
               ('Imerovigli', 'O ponto mais alto da caldeira, com vistas amplas e silêncio.'),
               ('Fira', 'A capital: restaurantes, vida noturna e acesso fácil a tudo.'),
               ('Firostefani', 'Entre Fira e Imerovigli, a poucos passos de cada lado.')],
        gal=[('dm-santorini-1', 'Cúpulas azuis sobre o mar Egeu'), ('dm-santorini-2', 'Escadaria branca descendo em direção ao mar'),
             ('c-santorini', 'Casas brancas de Oia sobre a caldeira'), ('dm-santorini-4', 'Terraço branco com mesa voltada para o mar')],
        gal_note='Imagens ilustrativas do destino.',
    ),
    dict(
        slug='mediterraneo-italiano', nome='Mediterrâneo italiano', title='Mediterrâneo <em>italiano</em>',
        crumb='Itália · Costa Amalfitana e Cinque Terre',
        sub='Vilarejos coloridos presos às falésias, limoeiros, barcos de madeira e mesas à beira do mar.',
        hero='dm-med-hero', hero_alt='Casas coloridas sobre as falésias da Costa Amalfitana, com barcos no mar turquesa', hero_pos='50% 60%',
        facts=[('Melhor época', 'Maio, junho e setembro'), ('Costa Amalfitana', 'Chegada por Nápoles'), ('Cinque Terre', 'Chegada por Gênova ou Pisa'), ('Fuso', '+4 a 5 h em relação a Brasília')],
        big='Duas costas, um mesmo ritmo: a Costa Amalfitana e as cinco vilas de Cinque Terre, ambas Patrimônio Mundial da UNESCO desde 1997. <em>A HPB Collection costura as duas no tempo certo.</em>',
        side=['Barco privativo até Capri, almoço em Positano, limoncello em Amalfi, os jardins de Ravello e as trilhas entre Vernazza e Monterosso.',
              'Pode começar em Roma ou terminar em Florença, com <b>trem, carro com motorista ou helicóptero</b>.'],
        side_img='dm-med-2', side_alt='Vila de Vernazza, em Cinque Terre, sobre o mar',
        exp=[('Capri de barco', 'Grutas, os Faraglioni e um mergulho em águas transparentes, em lancha privativa.'),
             ('Positano e Amalfi', 'Casas em cascata até a praia, a catedral de Amalfi e o limão da costa em tudo.'),
             ('Jardins de Ravello', 'Villa Rufolo e Villa Cimbrone, com o mar lá embaixo.'),
             ('Cinque Terre', 'Manarola, Vernazza e as vilas ligadas por trilhas e pelo trem à beira-mar.')],
        when='Maio, junho e setembro trazem mar quente e dias longos, sem o pico de julho e agosto. Boa parte dos hotéis da costa funciona entre abril e outubro.',
        areas=[('Positano', 'O cartão-postal: casas em cascata até a praia.'),
               ('Ravello', 'No alto da costa, silencioso, com os jardins mais bonitos.'),
               ('Amalfi', 'A cidade da catedral e o ponto de partida dos barcos.'),
               ('Vernazza', 'A vila mais charmosa de Cinque Terre, em torno do pequeno porto.')],
        gal=[('dm-med-1', 'Manarola, em Cinque Terre, sobre as rochas'), ('c-amalfi', 'Escadaria branca com vista para o Mediterrâneo'),
             ('dm-med-2', 'Vernazza vista da trilha, com o mar ao fundo'), ('dm-med-3', 'Vernazza iluminada ao entardecer')],
        gal_note='Imagens ilustrativas do destino.',
    ),
    dict(
        slug='paris', nome='Paris', title='Paris',
        crumb='França · Île-de-France',
        sub='A cidade-luz vivida com tempo: museus em horários tranquilos, mesas disputadas e passeios além do óbvio.',
        hero='dm-paris-hero', hero_alt='Torre Eiffel ao entardecer, vista do rio Sena', hero_pos='50% 45%',
        facts=[('Melhor época', 'Abril a junho e setembro–outubro'), ('Chegada', 'Aeroporto Charles de Gaulle'), ('Bate-voltas', 'Versalhes, Giverny e Champagne'), ('Fuso', '+4 a 5 h em relação a Brasília')],
        big='Paris recompensa quem não tem pressa. A HPB Collection reserva os horários, as mesas e os guias — <em>para você só escolher a próxima esquina.</em>',
        side=['Museus com guia, compras com personal shopper, jantares em endereços estrelados e um dia inteiro em Versalhes.',
              'A HPB já levou grupos a Paris e Versalhes: <b>parte das fotos desta página é dessas viagens</b>.'],
        side_img='franca-3', side_alt='Teto pintado de um dos salões do Palácio de Versalhes, em viagem HPB',
        exp=[('Louvre e Orsay', 'Visitas guiadas e roteiros sob medida para cada interesse.'),
             ('Versalhes', 'O palácio, a Galeria dos Espelhos e os jardins, com tempo para cada sala.'),
             ('Sena ao entardecer', 'Jantar a bordo ou barco privativo sob as pontes iluminadas.'),
             ('Mesa assinada', 'Reservas nos endereços mais disputados, de bistrôs clássicos a estrelados.')],
        when='Primavera (abril a junho) e outono (setembro e outubro) têm temperaturas amenas e a cidade no seu melhor. Em dezembro, as vitrines e as luzes de Natal.',
        areas=[('Saint-Germain', 'Cafés literários, galerias e a margem esquerda clássica.'),
               ('Le Marais', 'Ruas medievais, boutiques e a Place des Vosges.'),
               ('8º arrondissement', 'Champs-Élysées, avenue Montaigne e os palácios-hotéis.'),
               ('1º arrondissement', 'Louvre, Tuileries e Place Vendôme a pé.')],
        gal=[('franca-2', 'Capela Real do Palácio de Versalhes, em viagem HPB'), ('dm-paris-2', 'Rua parisiense com a Torre Eiffel ao fundo'),
             ('dm-paris-1', 'Telhados de Paris vistos do alto'), ('franca-1', 'Grupo HPB diante dos portões dourados de Versalhes')],
        gal_note='<b>Fotos reais</b> de viagem HPB a Versalhes ao lado de imagens ilustrativas de Paris.',
    ),
    dict(
        slug='veneza', nome='Veneza', title='Veneza',
        crumb='Itália · Vêneto',
        sub='Uma cidade sobre a lagoa, com cerca de 118 pequenas ilhas ligadas por pontes e canais — e nenhum carro.',
        hero='dm-veneza-hero', hero_alt='Grande Canal de Veneza com a Basílica de Santa Maria della Salute', hero_pos='50% 55%',
        facts=[('Melhor época', 'Abril a junho e setembro–outubro'), ('Chegada', 'Aeroporto Marco Polo + táxi aquático'), ('Ilhas', 'Murano, Burano e Torcello'), ('Fuso', '+4 a 5 h em relação a Brasília')],
        big='Veneza se revela devagar. A HPB Collection organiza a chegada de táxi aquático, os passeios fora do horário de pico e <em>a gôndola no momento certo do dia.</em>',
        side=['Palácios sobre o Grande Canal, o vidro de Murano, as casas coloridas de Burano e jantares em bacari escondidos.',
              'A HPB já conduziu grupos em Veneza: <b>parte das fotos desta página é dessas viagens</b>.'],
        side_img='veneza-2', side_alt='Grande Canal de Veneza visto em viagem HPB',
        exp=[('Grande Canal', 'De barco privativo, entre palácios góticos e renascentistas, até a Ponte de Rialto.'),
             ('Murano e Burano', 'O vidro soprado de Murano e as casas coloridas de Burano em um só dia.'),
             ('San Marco', 'Basílica, Palácio Ducal e a praça, com guia e em horário mais tranquilo.'),
             ('Gôndola ao entardecer', 'Pelos canais menores, quando a luz fica dourada.')],
        when='Abril a junho e setembro a outubro equilibram clima e movimento. Fevereiro tem o Carnaval; no fim do outono e no inverno, a cidade pode ter acqua alta.',
        areas=[('San Marco', 'O coração monumental, a passos da basílica.'),
               ('Dorsoduro', 'Accademia, Peggy Guggenheim e um ritmo mais calmo.'),
               ('Grande Canal', 'Palácios-hotéis com vista para o canal.'),
               ('Cannaregio', 'A Veneza dos venezianos, com bacari à beira d’água.')],
        gal=[('veneza-3', 'Ponte de Rialto e gôndola, em viagem HPB'), ('veneza-4', 'Canal estreito com gôndola, em viagem HPB'),
             ('dm-veneza-1', 'Palácios às margens do Grande Canal'), ('veneza-1', 'Grupo HPB reunido em Veneza')],
        gal_note='<b>Fotos reais</b> de viagens HPB a Veneza ao lado de imagens ilustrativas.',
    ),
]

STAR = '<!--svg:star-->'


def page(i, d):
    prev = DEST[i - 1]
    nxt = DEST[(i + 1) % len(DEST)]
    facts = '\n'.join(f'            <div><dt>{k}</dt><dd>{v}</dd></div>' for k, v in d['facts'])
    side = '\n'.join(f'          <p data-reveal>{p}</p>' for p in d['side'])
    exp = '\n'.join(
        f'          <li data-reveal style="--d: {n * 90}ms"><span class="dexp__n">0{n + 1}</span><h3>{t}</h3><p>{x}</p></li>'
        for n, (t, x) in enumerate(d['exp']))
    areas = '\n'.join(f'              <li><b>{a}</b><span>{x}</span></li>' for a, x in d['areas'])
    gal = '\n'.join(
        f'          <figure data-reveal="clip" style="--d: {n * 90}ms"><img data-img="{img}" sizes="(max-width: 980px) 50vw, 40vw" alt="{escape(alt)}"></figure>'
        for n, (img, alt) in enumerate(d['gal']))
    nome = d['nome']
    wa_conc = f'Olá! Gostaria de uma curadoria da HPB Collection para {nome}.'
    desc = f"{nome} com a HPB Collection: {d['sub']}"
    return f'''<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>{nome} — HPB Collection</title>
  <meta name="description" content="{escape(desc)}">
  <meta name="theme-color" content="#000000">
  <link rel="icon" href="/favicon-collection.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon-collection.png">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:title" content="{nome} — HPB Collection">
  <meta property="og:description" content="{escape(d['sub'])}">
  <meta property="og:image" content="/og-collection.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <script>
    try {{ var p = sessionStorage.getItem('hpb-portal'); if (p === 'dark') document.documentElement.classList.add('portal-in') }} catch (e) {{}}
  </script>
  <link rel="stylesheet" href="/src/styles/collection.css">
</head>
<body class="col col--dest">
  <a class="skip" href="#conteudo">Pular para o conteúdo</a>

  <div class="portal portal--in portal--dark" aria-hidden="true">
    <div class="portal__veil"></div>
    <div class="portal__mark"><!--svg:collection-logo--></div>
    <span class="portal__star">{STAR}</span>
  </div>
  <div class="portal portal--out portal--light" aria-hidden="true">
    <div class="portal__veil"></div>
    <div class="portal__mark"><!--svg:hpb-viagens--></div>
    <span class="portal__star">{STAR}</span>
  </div>

  <header class="chdr" data-hdr>
    <div class="chdr__in wrap">
      <a class="chdr__back" href="/collection/#destinos"><!--icon:arrow-left--><span>Destinos</span></a>
      <a class="chdr__logo" href="/collection/" aria-label="HPB Collection — início"><!--svg:collection-logo--></a>
      <a class="chdr__cta" data-wa="{escape(wa_conc)}">Concierge</a>
    </div>
  </header>

  <div class="page">
  <main id="conteudo">

    <section class="dhero" id="topo">
      <figure class="dhero__img"><img data-img="{d['hero']}" data-hero-img sizes="100vw" alt="{escape(d['hero_alt'])}" style="object-position: {d['hero_pos']}"></figure>
      <div class="dhero__copy wrap">
        <p class="dhero__crumb" data-chero-in><a href="/collection/#destinos">HPB Collection</a><span aria-hidden="true">·</span>{d['crumb']}</p>
        <h1 class="dhero__title" data-letters>{d['title']}</h1>
        <p class="dhero__sub" data-chero-in>{d['sub']}</p>
        <dl class="dhero__facts" data-chero-in>
{facts}
        </dl>
      </div>
    </section>

    <section class="dintro">
      <div class="wrap dintro__grid">
        <div>
          <p class="label label--ink" data-reveal><span class="label__star">{STAR}</span>O destino</p>
          <p class="dintro__big" data-reveal>{d['big']}</p>
        </div>
        <aside class="dintro__side">
          <figure class="dintro__pic" data-reveal="clip"><img data-img="{d['side_img']}" sizes="(max-width: 980px) 92vw, 420px" alt="{escape(d['side_alt'])}"></figure>
{side}
        </aside>
      </div>
    </section>

    <section class="dexp" aria-labelledby="dexp-t">
      <div class="wrap">
        <p class="label" data-reveal><span class="label__star">{STAR}</span>Experiências</p>
        <h2 class="ctitle ctitle--light dexp__title" id="dexp-t" data-reveal>O que viver em {nome}, <em>com tempo.</em></h2>
        <ol class="dexp__grid">
{exp}
        </ol>
      </div>
    </section>

    <section class="dinfo" aria-label="Planejamento">
      <div class="wrap dinfo__grid">
        <div class="dinfo__card" data-reveal>
          <p class="label label--ink"><span class="label__star">{STAR}</span>Quando ir</p>
          <h3>A melhor época</h3>
          <p>{d['when']}</p>
        </div>
        <div class="dinfo__card" data-reveal style="--d: 120ms">
          <p class="label label--ink"><span class="label__star">{STAR}</span>Onde se hospedar</p>
          <h3>Regiões que indicamos</h3>
          <ul class="dinfo__areas">
{areas}
          </ul>
        </div>
      </div>
    </section>

    <section class="dgal" aria-label="Galeria">
      <div class="wrap">
        <div class="dgal__grid">
{gal}
        </div>
        <p class="dgal__note">{d['gal_note']}</p>
      </div>
    </section>

    <section class="dcta">
      <div class="wrap">
        <span class="dcta__star" aria-hidden="true">{STAR}</span>
        <h2 class="ctitle ctitle--light" data-reveal>A sua viagem para {nome} <em>começa em uma conversa.</em></h2>
        <p data-reveal>Conte datas, ocasião e estilo de viagem. O concierge da HPB Collection devolve um roteiro autoral, com valores sob consulta.</p>
        <div class="dcta__actions" data-reveal>
          <a class="cbtn cbtn--gold" data-wa="{escape(wa_conc)}">Falar com o concierge</a>
          <a class="cbtn cbtn--line" href="/collection/#curadoria">Solicitar curadoria privada</a>
        </div>
      </div>
      <nav class="dnext wrap" aria-label="Outros destinos">
        <a href="/collection/{prev['slug']}/"><!--icon:arrow-left--><span>Anterior</span> <b>{prev['nome']}</b></a>
        <a href="/collection/{nxt['slug']}/"><span>Próximo</span> <b>{nxt['nome']}</b><!--icon:arrow-right--></a>
      </nav>
    </section>
  </main>

  <footer class="cftr">
    <div class="wrap">
      <!--svg:collection-logo class="cftr__logo"-->
      <div class="cftr__row">
        <p>Uma linha <a href="/" data-portal="light">HPB Viagens</a> · Grupo SB Travel</p>
        <p>Av. Tancredo Neves, 1632 · Salvador Trade Center, Torre Sul, Salas 1109–1111 · Salvador – BA</p>
        <p><a href="https://www.instagram.com/hpbviagens/" target="_blank" rel="noopener">Instagram</a> · <a href="mailto:contato@hpbviagens.com.br">contato@hpbviagens.com.br</a></p>
      </div>
      <p class="cftr__copy">© <span data-year>2026</span> HPB Viagens</p>
    </div>
  </footer>
  </div>

  <script type="module" src="/src/collection.js"></script>
</body>
</html>
'''


for i, d in enumerate(DEST):
    out = ROOT / 'collection' / d['slug'] / 'index.html'
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(page(i, d), encoding='utf-8')
    print('ok', out.relative_to(ROOT))
