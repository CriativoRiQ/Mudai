/* mudaí — página de imóveis
   Lê window.CONFIG e window.IMOVEIS (definidos no index.html) e monta:
   #comprar, #alugar, #vender e #imovel-<ID>. Não precisa de servidor. */
(function () {
  document.body.insertAdjacentHTML('afterbegin', '<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="i-wa" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3Z"/></symbol><symbol id="i-l" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M15 6l-6 6 6 6"/></symbol><symbol id="i-r" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M9 6l6 6-6 6"/></symbol><symbol id="i-pin" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5" fill="currentColor"/></symbol><symbol id="i-bed" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M3 18V7m0 7h18v4m0-4v-2a3 3 0 0 0-3-3h-7v5M7 11.5a1.5 1.5 0 1 0 0-.01"/></symbol><symbol id="i-bath" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-2Zm2 0V6a2 2 0 0 1 3.8-.9M7 19l-1 2m11-2 1 2"/></symbol><symbol id="i-car" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M4 16v-4l2-5h12l2 5v4H4Zm0 0v2h3v-2m10 0v2h3v-2M7.5 13h.01m9 0h.01"/></symbol><symbol id="i-area" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/></symbol><symbol id="i-insta" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor"/></symbol><symbol id="i-phone" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"/></symbol><symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path fill="none" stroke="currentColor" stroke-width="1.8" d="m4 7 8 6 8-6"/></symbol><symbol id="i-coin" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M14.5 9.2c-.5-.8-1.4-1.2-2.5-1.2-1.5 0-2.5.8-2.5 1.9 0 2.6 5 1.3 5 4.1 0 1.1-1.1 2-2.6 2-1.1 0-2-.4-2.5-1.2M12 6.5V8m0 8v1.5"/></symbol><symbol id="i-key" viewBox="0 0 24 24"><circle cx="8" cy="15" r="4.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="m11.2 11.8 8.3-8.3M16.5 6.5l2.5 2.5M14 9l2 2"/></symbol><symbol id="i-x" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M6 6l12 12M18 6 6 18"/></symbol><symbol id="i-share" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.3 10.8 7.4-4m-7.4 6.4 7.4 4"/></g></symbol><symbol id="i-copy" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></g></symbol><symbol id="i-photo" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="m21 16-5-5-8 8"/></g></symbol><symbol id="i-map" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Zm0 0v14m6-12v14"/></symbol><symbol id="i-check" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="m5 12.5 4.5 4.5L19 7.5"/></symbol><symbol id="i-shower" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M4 20V7a3 3 0 0 1 6 0m-2.5 3.5h9M9 14v.01M12 14v.01M15 14v.01M10.5 17v.01M13.5 17v.01"/></symbol><symbol id="i-house" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M3 11 12 4l9 7M5.5 9.5V20h13V9.5M10 20v-5h4v5"/></symbol><symbol id="i-terrain" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="m3 19 6-9 4 5 3-3 5 7H3Z"/><circle cx="17" cy="6" r="2" fill="none" stroke="currentColor" stroke-width="1.8"/></symbol><symbol id="i-swap" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M4 8h14l-3-3M20 16H6l3 3"/></symbol><symbol id="i-sofa" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M3 12a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3v-5Zm2 5v2m14-2v2"/></symbol><symbol id="i-search" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></g></symbol><symbol id="i-play" viewBox="0 0 24 24"><path fill="currentColor" d="M8 5.5v13l11-6.5-11-6.5Z"/></symbol><symbol id="i-floor" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M4 20h16M6 20V9h5v11m2 0V4h5v16"/></symbol></svg>');

  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const icon = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
  const brl = n => (+n || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
  const nfmt = n => (+n || 0).toLocaleString('pt-BR');
  const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  const num = v => typeof v === 'number' ? v : +String(v || '').replace(/\./g, '').replace(',', '.').replace(/[^\d.]/g, '') || 0;
  const pl = (n, s, p) => `${nfmt(n)} ${n == 1 ? s : p}`;
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  const C = window.CONFIG || {};
  const WA = String(C.whatsapp || '').replace(/\D/g, '');
  const waURL = msg => WA ? `https://wa.me/${WA}?text=${encodeURIComponent(msg)}` : '';

  /* ---------- dados ---------- */
  const raw = window.IMOVEIS;
  const broken = !Array.isArray(raw);
  const fotoURL = (pasta, f) => 'fotos/' + encodeURIComponent(pasta) + '/' + encodeURIComponent(f);
  const ALL = (broken ? [] : raw).filter(i => i && i.publicado !== false).map(i => {
    const id = String(i.id ?? '').trim();
    const pasta = i.pasta || `ID ${id} - ${i.titulo || ''}`.trim();
    const fin = norm(i.finalidade || 'venda');
    const venda = fin.includes('venda') || fin.includes('vender'), aluguel = fin.includes('alug');
    let fotos = i.fotos;
    if (typeof fotos === 'number') fotos = Array.from({ length: fotos }, (_, n) => String(n + 1).padStart(2, '0') + '.jpg');
    fotos = (Array.isArray(fotos) ? fotos : []).filter(Boolean).map(f => /^(https?:)?\/\//.test(f) ? f : fotoURL(pasta, f));
    return {
      ...i, id, pasta, fotos,
      titulo: i.titulo || `Imóvel ID ${id}`,
      venda: venda || !aluguel, aluguel,
      valorVenda: num(i.valorVenda), valorAluguel: num(i.valorAluguel), condominio: num(i.condominio), iptu: num(i.iptu),
      areaConstruida: num(i.areaConstruida), areaTerreno: num(i.areaTerreno),
      quartos: num(i.quartos), suites: num(i.suites), banheiros: num(i.banheiros), vagas: num(i.vagas),
      comodidades: Array.isArray(i.comodidades) ? i.comodidades.filter(Boolean) : [],
      local: [i.bairro, i.cidade].filter(Boolean).join(', ')
    };
  });
  const byId = id => ALL.find(i => i.id === String(id));
  const area = im => im.areaConstruida || im.areaTerreno;
  const priceOf = (im, tab) => tab === 'alugar' ? im.valorAluguel : im.valorVenda;
  const finLabel = im => im.venda && im.aluguel ? 'Venda e aluguel' : im.aluguel ? 'Aluguel' : 'Venda';

  /* ---------- partes reutilizadas ---------- */
  const noFoto = () => `<div class="nofoto">${icon('i-photo')}Fotos em breve</div>`;
  const img = (src, alt, eager) => `<img src="${esc(src)}" alt="${esc(alt)}" loading="${eager ? 'eager' : 'lazy'}" decoding="async">`;
  document.addEventListener('error', e => {
    const t = e.target;
    if (t.tagName === 'IMG' && !t.dataset.err && !t.closest('.lb')) { t.dataset.err = 1; t.insertAdjacentHTML('afterend', noFoto()); t.remove(); }
  }, true);

  const specs = im => {
    const a = [];
    if (area(im)) a.push(`<span>${icon('i-area')}${nfmt(area(im))} m²</span>`);
    if (im.quartos) a.push(`<span>${icon('i-bed')}${pl(im.quartos, 'quarto', 'quartos')}</span>`);
    if (im.banheiros) a.push(`<span>${icon('i-shower')}${pl(im.banheiros, 'banheiro', 'banheiros')}</span>`);
    if (im.vagas) a.push(`<span>${icon('i-car')}${pl(im.vagas, 'vaga', 'vagas')}</span>`);
    return a.join('');
  };
  const priceHTML = (im, tab) => {
    const al = tab === 'alugar' || (!im.venda && im.aluguel);
    const v = al ? im.valorAluguel : im.valorVenda;
    return v ? (al ? `${brl(v)}<small>por mês</small>` : brl(v)) : '<span class="consult">Valor sob consulta</span>';
  };
  const card = (im, tab) => `<a class="card" href="#imovel-${encodeURIComponent(im.id)}">
      <div class="ph">${im.fotos[0] ? img(im.fotos[0], im.titulo) : noFoto()}
        <div class="chips"><span class="chip op">${finLabel(im)}</span>${im.destaque ? '<span class="chip dest">Destaque</span>' : ''}</div>
        ${im.fotos.length > 1 ? `<span class="nph">${icon('i-photo')}${im.fotos.length}</span>` : ''}</div>
      <div class="cb">
        <p class="ck"><span class="id">ID ${esc(im.id)}</span>${im.tipo ? `<span>${esc(im.tipo)}</span>` : ''}${im.local ? `<span>${esc(im.local)}</span>` : ''}</p>
        <h3>${esc(im.titulo)}</h3>
        <div class="specs">${specs(im)}</div>
        <p class="price">${priceHTML(im, tab)}</p>
      </div></a>`;

  /* ---------- lista ---------- */
  const TABS = {
    comprar: { t: 'Imóveis <em>à venda</em>', doc: 'Imóveis à venda', sub: 'Casas, duplex, lotes e pontos comerciais à venda, com fotos, valores e atendimento direto pelo WhatsApp.', faixas: [200e3, 300e3, 400e3, 500e3, 750e3, 1e6, 1.5e6, 2e6] },
    alugar: { t: 'Imóveis <em>para alugar</em>', doc: 'Imóveis para alugar', sub: 'Imóveis para alugar com valores claros: aluguel, condomínio e IPTU na mesma tela.', faixas: [1000, 1500, 2000, 3000, 5000, 8000] },
    vender: { t: 'Anuncie <em>com a mudaí</em>', doc: 'Anunciar meu imóvel', sub: 'Venda ou alugue o seu imóvel com quem acompanha a mudança do começo ao fim.' }
  };
  const F = { q: '', tipo: '', bairro: '', quartos: '', max: '', sort: '' };
  let tab = 'comprar', listScroll = 0;

  const fillSel = (sel, label, values, cur) => {
    sel.innerHTML = `<option value="">${label}</option>` + values.map(v => `<option value="${esc(v)}">${esc(v)}</option>`).join('');
    sel.value = values.includes(cur) ? cur : '';
  };
  function setupFilters() {
    const base = ALL.filter(im => tab === 'alugar' ? im.aluguel : im.venda);
    const uniq = arr => [...new Set(arr.filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
    fillSel($('#ftipo'), 'Todos', uniq(base.map(i => i.tipo)), F.tipo);
    fillSel($('#fbairro'), 'Todos', uniq(base.flatMap(i => [i.bairro, i.cidade])), F.bairro);
    const fx = TABS[tab].faixas || [];
    $('#fmax').innerHTML = '<option value="">Qualquer valor</option>' + fx.map(v => `<option value="${v}">${brl(v)}</option>`).join('');
    $('#fmax').value = fx.includes(+F.max) ? F.max : (F.max = '');
    F.tipo = $('#ftipo').value; F.bairro = $('#fbairro').value;
    $('#fq').value = F.q; $('#fquartos').value = F.quartos; $('#fsort').value = F.sort;
  }
  function renderList() {
    if (broken) {
      $('#count').textContent = '';
      $('#grid').innerHTML = `<div class="empty"><h3>Não foi possível ler a lista de imóveis</h3><p>Confira a área de edição do index.html: provavelmente falta uma vírgula, uma aspa ou um colchete.</p></div>`;
      return;
    }
    const q = norm(F.q).split(/\s+/).filter(Boolean);
    let list = ALL.filter(im => tab === 'alugar' ? im.aluguel : im.venda);
    if (F.tipo) list = list.filter(im => im.tipo === F.tipo);
    if (F.bairro) list = list.filter(im => im.bairro === F.bairro || im.cidade === F.bairro);
    if (+F.quartos) list = list.filter(im => im.quartos >= +F.quartos);
    if (+F.max) list = list.filter(im => priceOf(im, tab) && priceOf(im, tab) <= +F.max);
    const idq = norm(F.q).match(/^(?:id|cod|codigo)?\s*[.:#-]?\s*(\d+)$/);
    if (idq) list = list.filter(im => im.id === idq[1]);
    else if (q.length) list = list.filter(im => { const h = norm(['id ' + im.id, im.id, im.titulo, im.tipo, im.bairro, im.cidade, im.endereco, im.pasta, ...im.comodidades].join(' ')); return q.every(t => h.includes(t)); });
    const P = im => priceOf(im, tab) || Infinity;
    const S = {
      menor: (a, b) => P(a) - P(b),
      maior: (a, b) => (priceOf(b, tab) || -1) - (priceOf(a, tab) || -1),
      area: (a, b) => area(b) - area(a),
      id: (a, b) => (+a.id || 0) - (+b.id || 0)
    };
    list.sort(S[F.sort] || ((a, b) => (b.destaque === true) - (a.destaque === true) || (+a.id || 0) - (+b.id || 0)));
    const filtered = F.q || F.tipo || F.bairro || F.quartos || F.max;
    $('#fclear').hidden = !filtered;
    $('#count').innerHTML = `<b>${list.length}</b> ${list.length === 1 ? 'imóvel' : 'imóveis'} ${tab === 'alugar' ? 'para alugar' : 'à venda'}`;
    const cta = WA ? `<a class="btn btn-g" href="${esc(waURL(`Olá! Procuro um imóvel para ${tab === 'alugar' ? 'alugar' : 'comprar'} e não achei na página. Podem me ajudar?`))}" target="_blank" rel="noopener">${icon('i-wa')}Pedir ajuda a um corretor</a>` : '';
    $('#grid').innerHTML = list.length ? list.map(im => card(im, tab)).join('')
      : `<div class="empty"><h3>${filtered ? 'Nenhum imóvel com esses filtros' : tab === 'alugar' ? 'Nenhum imóvel para alugar no momento' : 'Nenhum imóvel à venda no momento'}</h3><p>${filtered ? 'Tente tirar algum filtro.' : 'Novos imóveis entram toda semana.'} Ou conte para um corretor o que você procura.</p>${cta}</div>`;
  }
  let t;
  $('#filters').addEventListener('input', e => {
    const k = { fq: 'q', ftipo: 'tipo', fbairro: 'bairro', fquartos: 'quartos', fmax: 'max', fsort: 'sort' }[e.target.id];
    if (!k) return; F[k] = e.target.value;
    clearTimeout(t); t = setTimeout(renderList, k === 'q' ? 160 : 0);
  });
  $('#fclear').addEventListener('click', () => { Object.assign(F, { q: '', tipo: '', bairro: '', quartos: '', max: '' }); setupFilters(); renderList(); });

  /* ---------- anunciar ---------- */
  $('#sellForm').addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target, d = Object.fromEntries(new FormData(f)), err = $('#sellErr');
    $$('[aria-invalid]', f).forEach(x => x.removeAttribute('aria-invalid'));
    const bad = [];
    if (!d.nome.trim()) bad.push(f.nome);
    if (d.fone.replace(/\D/g, '').length < 10) bad.push(f.fone);
    if (bad.length) { bad.forEach(x => x.setAttribute('aria-invalid', 'true')); err.textContent = 'Preencha seu nome e um WhatsApp com DDD.'; bad[0].focus(); return; }
    if (!WA) { err.textContent = 'O WhatsApp da mudaí ainda não foi configurado nesta página.'; return; }
    err.textContent = '';
    const msg = `Olá! Quero *${d.quer.toLowerCase()}* o meu imóvel.\n\n` + [`*Nome:* ${d.nome}`, `*WhatsApp:* ${d.fone}`, `*Tipo:* ${d.tipo}`,
      d.local && `*Local:* ${d.local}`, d.quartos && `*Quartos:* ${d.quartos}`, d.valor && `*Valor pretendido:* R$ ${d.valor}`, d.msg && `*Detalhes:* ${d.msg}`].filter(Boolean).join('\n');
    const a = document.createElement('a'); a.href = waURL(msg); a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove();
  });

  /* ---------- detalhe ---------- */
  const ytId = u => { const m = String(u || '').match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/); return m && m[1]; };
  function renderDetail(im) {
    const n = im.fotos.length, show = im.fotos.slice(0, 5);
    const gal = n ? `<div class="gal n${Math.min(n, 5)}">${show.map((f, i) => `<button type="button" data-foto="${i}" aria-label="Abrir foto ${i + 1} de ${n}">${img(f, i ? '' : im.titulo, i === 0)}${i === show.length - 1 && n > 1 ? `<span class="all">${icon('i-photo')}Ver as ${n} fotos</span>` : ''}</button>`).join('')}</div>
        <div class="gal-m">${im.fotos.map((f, i) => `<button type="button" data-foto="${i}" aria-label="Abrir foto ${i + 1} de ${n}">${img(f, i ? '' : im.titulo, i === 0)}${n > 1 ? `<span class="nph">${i + 1}/${n}</span>` : ''}</button>`).join('')}</div>`
      : `<div class="gal-empty">${noFoto()}</div>`;
    const facts = [
      im.areaConstruida && ['i-area', nfmt(im.areaConstruida) + ' m²', 'área construída'],
      im.areaTerreno && ['i-terrain', nfmt(im.areaTerreno) + ' m²', 'terreno'],
      im.quartos && ['i-bed', im.quartos, im.quartos == 1 ? 'quarto' : 'quartos'],
      im.suites && ['i-bath', im.suites, im.suites == 1 ? 'suíte' : 'suítes'],
      im.banheiros && ['i-shower', im.banheiros, im.banheiros == 1 ? 'banheiro' : 'banheiros'],
      im.vagas && ['i-car', im.vagas, im.vagas == 1 ? 'vaga' : 'vagas']
    ].filter(Boolean);
    const flags = [im.financiamento && ['i-coin', 'Aceita financiamento'], im.permuta && ['i-swap', 'Aceita permuta'], im.mobiliado && ['i-sofa', 'Mobiliado']].filter(Boolean);
    const yt = ytId(im.video);
    const msg = `Olá! Tenho interesse no imóvel *ID ${im.id} – ${im.titulo}*. Ainda está disponível?\n${location.href.split('#')[0]}#imovel-${im.id}`;
    const prices = [];
    if (im.venda) prices.push(`<div class="pl big"><span>Valor de venda</span><b>${im.valorVenda ? brl(im.valorVenda) : '<span class="consult">Sob consulta</span>'}</b></div>`);
    if (im.aluguel) prices.push(`<div class="pl big"><span>Aluguel por mês</span><b>${im.valorAluguel ? brl(im.valorAluguel) : '<span class="consult">Sob consulta</span>'}</b></div>`);
    if (im.condominio) prices.push(`<div class="pl sm"><span>Condomínio</span><b>${brl(im.condominio)}/mês</b></div>`);
    if (im.iptu) prices.push(`<div class="pl sm"><span>IPTU</span><b>${brl(im.iptu)}/ano</b></div>`);
    const rel = ALL.filter(x => x !== im && ((im.venda && x.venda) || (im.aluguel && x.aluguel))).sort((a, b) => (b.bairro === im.bairro) - (a.bairro === im.bairro) || (b.tipo === im.tipo) - (a.tipo === im.tipo)).slice(0, 3);
    const relTab = im.venda ? 'comprar' : 'alugar';

    $('#vDetalhe').innerHTML = `<div class="wrap">
      <button type="button" class="back" id="back">${icon('i-l')}Voltar aos imóveis</button>
      ${gal}
      <div class="dgrid">
        <div>
          <header class="dhead">
            <p class="ck"><span class="id">ID ${esc(im.id)}</span><span>${finLabel(im)}</span>${im.tipo ? `<span>${esc(im.tipo)}</span>` : ''}</p>
            <h1>${esc(im.titulo)}</h1>
            ${im.local || im.endereco ? `<p class="dloc">${icon('i-pin')}${esc([im.endereco, im.local].filter(Boolean).join(' · '))}</p>` : ''}
          </header>
          ${facts.length ? `<div class="facts">${facts.map(f => `<div>${icon(f[0])}<b>${f[1]}</b><span>${f[2]}</span></div>`).join('')}</div>` : '<div style="height:24px"></div>'}
          ${im.descricao ? `<section class="dsec"><h2>Sobre o imóvel</h2><p class="desc">${esc(im.descricao)}</p></section>` : ''}
          ${im.comodidades.length ? `<section class="dsec"><h2>Características</h2><ul class="coms">${im.comodidades.map(c => `<li>${icon('i-check')}${esc(c)}</li>`).join('')}</ul></section>` : ''}
          ${yt ? `<section class="dsec"><h2>Vídeo</h2><div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${yt}" title="Vídeo do imóvel" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div></section>` : ''}
          ${im.mapa || im.local ? `<section class="dsec"><h2>Localização</h2><p class="dloc" style="margin-bottom:14px">${icon('i-pin')}${esc([im.endereco, im.local].filter(Boolean).join(' · ') || 'Consulte o corretor')}</p>${im.mapa ? `<a class="btn btn-o" href="${esc(im.mapa)}" target="_blank" rel="noopener">${icon('i-map')}Ver no Google Maps</a>` : ''}</section>` : ''}
        </div>
        <aside class="aside" aria-label="Valores e contato">
          ${prices.join('')}
          ${flags.length ? `<div class="flags">${flags.map(f => `<span>${icon(f[0])}${f[1]}</span>`).join('')}</div>` : ''}
          ${WA ? `<a class="btn btn-g" href="${esc(waURL(msg))}" target="_blank" rel="noopener">${icon('i-wa')}Quero saber mais</a>
          <a class="btn btn-o" href="${esc(waURL(`Olá! Gostaria de agendar uma visita ao imóvel *ID ${im.id} – ${im.titulo}*.`))}" target="_blank" rel="noopener">${icon('i-key')}Agendar visita</a>`
          : C.email ? `<a class="btn btn-g" href="mailto:${esc(C.email)}?subject=${encodeURIComponent('Interesse no imóvel ID ' + im.id)}">${icon('i-mail')}Quero saber mais</a>` : ''}
          <button type="button" class="btn btn-o" id="share">${icon('i-share')}<span>Compartilhar</span></button>
          <p class="note">Informe o <b>ID ${esc(im.id)}</b> ao falar com o corretor.</p>
        </aside>
      </div>
      ${rel.length ? `<section class="rel"><h2>Outros imóveis</h2><div class="grid">${rel.map(x => card(x, relTab)).join('')}</div></section>` : ''}
    </div>`;

    $('#back').addEventListener('click', () => { if (cameFromList) history.back(); else location.hash = relTab; });
    $('#share').addEventListener('click', async e => {
      const url = location.href, b = e.currentTarget;
      if (navigator.share) { try { await navigator.share({ title: im.titulo + ' · mudaí', url }); } catch (er) {} return; }
      try { await navigator.clipboard.writeText(url); $('span', b).textContent = 'Link copiado'; setTimeout(() => { $('span', b).textContent = 'Compartilhar'; }, 2200); } catch (er) { prompt('Copie o link do imóvel:', url); }
    });
    $$('[data-foto]', $('#vDetalhe')).forEach(b => b.addEventListener('click', () => openLB(im, +b.dataset.foto, b)));
  }

  /* ---------- fotos em tela cheia ---------- */
  const lb = $('#lb');
  let LB = { im: null, i: 0, from: null };
  function showLB(i) {
    const n = LB.im.fotos.length; LB.i = (i + n) % n;
    $('#lbImg').src = LB.im.fotos[LB.i]; $('#lbImg').alt = `${LB.im.titulo} — foto ${LB.i + 1}`;
    $('#lbN').textContent = `${LB.i + 1} / ${n}`;
    $('#lbPrev').hidden = $('#lbNext').hidden = n < 2;
    [LB.i + 1, LB.i - 1].forEach(k => { const p = new Image(); p.src = LB.im.fotos[(k + n) % n]; });
  }
  function openLB(im, i, from) { LB = { im, i, from }; lb.hidden = false; document.body.style.overflow = 'hidden'; showLB(i); $('#lbX').focus(); }
  function closeLB() { lb.hidden = true; document.body.style.overflow = ''; LB.from?.focus(); }
  $('#lbX').addEventListener('click', closeLB);
  $('#lbPrev').addEventListener('click', () => showLB(LB.i - 1));
  $('#lbNext').addEventListener('click', () => showLB(LB.i + 1));
  $('#lbStage').addEventListener('click', e => { if (e.target === e.currentTarget) closeLB(); });
  addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLB();
    else if (e.key === 'ArrowLeft') showLB(LB.i - 1);
    else if (e.key === 'ArrowRight') showLB(LB.i + 1);
    else if (e.key === 'Tab') { const f = $$('button:not([hidden])', lb); const k = f.indexOf(document.activeElement); e.preventDefault(); f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
  });
  let sx = null, sy = 0;
  $('#lbStage').addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; });
  $('#lbStage').addEventListener('pointerup', e => {
    if (sx === null) return; const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) showLB(LB.i + (dx < 0 ? 1 : -1));
  });

  /* ---------- rotas ---------- */
  let cameFromList = false, lastView = '';
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    const m = h.match(/^imovel-(.+)$/);
    if (!lb.hidden) closeLB();
    if (m) {
      const im = byId(m[1]);
      if (im) {
        cameFromList = lastView === 'lista';
        if (lastView === 'lista') listScroll = scrollY;
        renderDetail(im);
        $('#vLista').hidden = true; $('#vDetalhe').hidden = false;
        document.title = `${im.titulo} · ID ${im.id} · mudaí`;
        scrollTo(0, 0); lastView = 'detalhe'; setNav('');
        return;
      }
    }
    const next = TABS[h] ? h : 'comprar';
    const wasDetail = lastView === 'detalhe';
    if (next !== tab) { tab = next; F.max = ''; }
    $('#vDetalhe').hidden = true; $('#vDetalhe').innerHTML = ''; $('#vLista').hidden = false;
    $('#hTitle').innerHTML = TABS[tab].t; $('#hSub').textContent = TABS[tab].sub;
    document.title = TABS[tab].doc + ' · mudaí';
    $$('.tabs [role=tab]').forEach(a => a.setAttribute('aria-selected', a.dataset.tab === tab));
    setNav(tab);
    const sell = tab === 'vender';
    $('#secLista').hidden = sell; $('#secVender').hidden = !sell;
    if (!sell) { setupFilters(); renderList(); }
    if (wasDetail) requestAnimationFrame(() => scrollTo(0, listScroll));
    lastView = 'lista';
  }
  const setNav = cur => $$('[data-nav]').forEach(a => a.dataset.nav === cur ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  addEventListener('hashchange', route);
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  /* ---------- cabeçalho, rodapé, WhatsApp ---------- */
  if (C.linkSite) { $('#navSite').href = C.linkSite; $('#navSite').hidden = false; }
  if (WA) {
    $('#hdWa').href = waURL($('#hdWa').dataset.wa); $('#hdWa').target = '_blank'; $('#hdWa').rel = 'noopener';
    const fab = $('#fab'); fab.href = $('#hdWa').href; fab.target = '_blank'; fab.rel = 'noopener'; fab.hidden = false;
  } else $('#hdWa').hidden = true;
  const ft = [];
  if (WA) ft.push(`<a href="${esc(waURL('Olá! Vim pela página de imóveis da mudaí.'))}" target="_blank" rel="noopener">${icon('i-wa')}${esc(C.telefone || 'WhatsApp')}</a>`);
  else if (C.telefone) ft.push(`<a href="tel:${esc(C.telefone.replace(/\D/g, ''))}">${icon('i-phone')}${esc(C.telefone)}</a>`);
  if (C.email) ft.push(`<a href="mailto:${esc(C.email)}">${icon('i-mail')}${esc(C.email)}</a>`);
  if (C.instagram) ft.push(`<a href="${esc(C.instagram)}" target="_blank" rel="noopener">${icon('i-insta')}Instagram</a>`);
  if (C.endereco) ft.push(`<span>${esc(C.endereco)}</span>`);
  if (C.creci) ft.push(`<span>CRECI ${esc(C.creci)}</span>`);
  $('#ftContato').innerHTML = ft.join('');

  route();
})();
