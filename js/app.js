/* =========================================================
   SAKURA COLOR — app.js
   1. Catálogo · 2. Utilidades · 3. Carrinho · 4. Layout
   5. Cards · 6. Páginas · 7. Inicialização
   ========================================================= */
document.documentElement.classList.add('js');

/* ---------- 1. CATÁLOGO (edite aqui nomes, preços e imagens) ---------- */
const PRODUTOS = [
  { id:'pigma-holder', nome:'Pigma Holder', cat:'marcador', preco:79.90, selo:'Ideal para artistas', icone:'★', img:'img/pigma-holder.png', tags:['Desenho','Técnico'],
    desc:'Suporte para os bicos técnicos da linha Pigma. Firme na mão e preciso em cada traço.' },
  { id:'pigma-brush', nome:'Pigma Brush', cat:'marcador', preco:29.90, selo:'Novo', icone:'✦', img:'img/pigma-brush.png', tags:['Desenho','Lettering','Ilustração'],
    desc:'Ponta pincel flexível com tinta Pigma à prova d’água e resistente à luz. Perfeita para lettering e contornos expressivos.' },
  { id:'pigma-pen-brush', nome:'Pigma Pen Brush', cat:'marcador', preco:21.90, selo:'Mais vendido', icone:'♛', img:'img/pigma-pen-brush.png', tags:['Lettering','Caligrafia'],
    desc:'Ponta pincel com tinta pigmentada preta para lettering, caligrafia e sombras com variação de espessura.' },
  { id:'pen-touch', nome:'Pen Touch Dourada', cat:'marcador', preco:34.90, selo:'Metálica', icone:'✦', img:'img/pen-touch.png', tags:['Detalhes','Personalização'],
    desc:'Marcador de tinta metálica opaca que cobre bem até superfícies escuras. Brilho dourado para detalhes e personalizações.' },
  { id:'pen-touch-xf', nome:'Pen Touch Extra Fine', cat:'marcador', preco:12.90, selo:'Mais vendido', icone:'♛', img:'img/pen-touch-extra-fine.png', tags:['Detalhes','Multissuperfície'],
    desc:'Ponta extra fina de 0,7 mm para detalhes delicados em papel, vidro, plástico e metal.' },
  { id:'koi-coloring', nome:'Koi Coloring Brush', cat:'aquarela', preco:19.90, selo:'Mais vendido', icone:'♛', img:'img/koi-coloring-brush.png', tags:['Aquarela','Lettering'],
    desc:'Caneta pincel com tinta à base de água que se mistura como aquarela. Cores vibrantes para colorir e fazer lettering.' },
  { id:'koi-water', nome:'Koi Water Brush', cat:'aquarela', preco:23.90, selo:'Essencial', icone:'✿', img:'img/koi-water.png', tags:['Aquarela','Pincel'],
    desc:'Pincel com reservatório de água: é só apertar para umedecer e diluir as cores, sem precisar de copo.' },
  { id:'mat-water', nome:'Mat Water Colors 24 cores', cat:'aquarela', preco:149.90, selo:'Mais vendido', icone:'♛', img:'img/mat-water-colors.png', tags:['Aquarela','Pintura'],
    desc:'Estojo com 24 tubos de aquarela em pasta com acabamento fosco. Cores que se misturam bem e rendem muito.' },
  { id:'poster-color', nome:'Poster Color Carmim', cat:'aquarela', preco:39.90, selo:'Qualidade Sakura', icone:'✿', img:'img/poster-color.png', tags:['Guache','Pintura'],
    desc:'Tinta guache de cor intensa e cobertura opaca. Mistura fácil e secagem rápida, ótima para cartazes e pinturas.' },
  { id:'nouvel-colorido', nome:'Nouvel Carré Colorido', cat:'pastel', preco:79.90, selo:'12 cores', icone:'✦', img:'img/nouvel-colorido.png', tags:['Pastel','Cores'],
    desc:'12 bastões de pastel seco de cores intensas, macios e fáceis de esfumar. Ideais para degradês e estudos de cor.' },
  { id:'nouvel-preto', nome:'Nouvel Carré Preto', cat:'pastel', preco:99.90, selo:'Ideal para artistas', icone:'★', img:'img/nouvel-preto.png', tags:['Pastel','Esboço'],
    desc:'6 bastões pretos para esboços, sombreamentos e detalhes de alto contraste.' },
  { id:'gelly-roll', nome:'Gelly Roll Moonlight', cat:'escrita', preco:11.90, selo:'Para papel preto', icone:'✦', img:'img/gelly-roll.png', tags:['Gel','Decoração'],
    desc:'Tinta gel luminosa e opaca que se destaca até em papéis escuros. A favorita para mandalas e decoração.' },
  { id:'quickie', nome:'Quickie Pinpoint', cat:'escrita', preco:14.90, selo:'Mais vendido', icone:'♛', img:'img/quickie.png', tags:['Escrita','Planner'],
    desc:'Caneta de ponta fina com escrita leve e uniforme para anotações, estudos e planners.' },
  { id:'retrico', nome:'Retrico 0.3', cat:'escrita', preco:9.90, selo:'Básico', icone:'✿', img:'img/retrico.png', tags:['Desenho','Esboço'],
    desc:'Lapiseira 0.3 de corpo anatômico e traço fino e preciso, para esboços e anotações.' }
];
const CATEGORIAS = [['todos','Todos'],['marcador','Marcadores'],['aquarela','Aquarela e tinta'],['pastel','Pastel'],['escrita','Gel e escrita']];
const FRETE = 8.45;
const FRETE_GRATIS = 150;

/* textos da página de produto, por categoria */
const INFO_CATEGORIA = {
  marcador:{ ideal:'Lettering, ilustração, contornos, bullet journal e personalização de objetos.',
             uso:'Segure a caneta em um ângulo leve e trace sem pressionar demais a ponta. Tampe sempre após o uso para a tinta não secar.' },
  aquarela:{ ideal:'Pintura em aquarela, colorir ilustrações, lettering e estudos de cor.',
             uso:'Use papel próprio para aquarela (a partir de 200 g/m²). Dilua com água para tons mais claros e sobreponha camadas só depois que a anterior secar.' },
  pastel:  { ideal:'Esboços, retratos, paisagens, degradês e sombreamentos.',
             uso:'Use a ponta do bastão para linhas e a lateral para preencher áreas. Esfume com o dedo ou um esfuminho e finalize com spray fixador.' },
  escrita: { ideal:'Anotações, planners, decoração de cadernos e desenhos em papel escuro.',
             uso:'Escreva com pressão leve e constante. Com canetas gel, espere alguns segundos para a tinta secar antes de passar a mão.' }
};

/* ---------- 2. UTILIDADES ---------- */
const $ = s => document.querySelector(s);
const brl = n => n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const achar = id => PRODUTOS.find(p => p.id === id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const semMovimento = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

const ICONES = {
  busca:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  perfil:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>',
  carrinho:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 3h3l2.6 12.2a1 1 0 0 0 1 .8h9.7a1 1 0 0 0 1-.8L21 7H6"/><circle cx="9.5" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg>',
  menu:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  lixo:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>'
};

function toast(msg){
  let t = $('.toast');
  if(!t){ t=document.createElement('div'); t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('mostra');
  clearTimeout(t._t); t._t = setTimeout(()=>t.classList.remove('mostra'), 2400);
}

/* imagem que ainda não existe: esconde e mostra 桜 (exceto as decorativas) */
function marcarSemImagem(img){
  img.classList.add('sem-img');
  if(!('decorativa' in img.dataset)) img.parentElement?.classList.add('vazio');
}
document.addEventListener('error', e => { if(e.target.tagName==='IMG') marcarSemImagem(e.target); }, true);
function checarImagens(){
  document.querySelectorAll('img').forEach(img => { if(img.complete && img.naturalWidth===0) marcarSemImagem(img); });
}

/* aparecer ao rolar */
let observador;
function revelar(){
  const els = document.querySelectorAll('[data-revelar]:not(.visivel)');
  if(!('IntersectionObserver' in window) || semMovimento()){ els.forEach(el=>el.classList.add('visivel')); return; }
  observador ||= new IntersectionObserver(entradas => entradas.forEach(en => {
    if(en.isIntersecting){ en.target.classList.add('visivel'); observador.unobserve(en.target); }
  }), { threshold:.12, rootMargin:'0px 0px -40px 0px' });
  els.forEach((el,i) => { el.style.transitionDelay = (i%4)*80+'ms'; observador.observe(el); });
}

/* pétalas de sakura */
function petalas(alvo, n){
  if(!alvo || semMovimento()) return;
  for(let i=0;i<n;i++){
    const s=document.createElement('span'), t=9+Math.random()*10, tam=8+Math.random()*10;
    s.className='petala';
    s.style.cssText=`left:${Math.random()*100}%;width:${tam}px;height:${tam*.8}px;animation-duration:${t}s;animation-delay:${-Math.random()*t}s;--x:${Math.round(Math.random()*180-40)}px;--r:${Math.round(200+Math.random()*500)}deg`;
    alvo.appendChild(s);
  }
}

/* ---------- 3. CARRINHO (salvo no navegador) ---------- */
const Carrinho = {
  ler(){ try{ return JSON.parse(localStorage.getItem('sakura_carrinho')) || {}; }catch{ return {}; } },
  salvar(c, pular){ localStorage.setItem('sakura_carrinho', JSON.stringify(c)); atualizarBadge(pular); window.dispatchEvent(new Event('carrinho')); },
  add(id, n=1){ const c=this.ler(); c[id]=(c[id]||0)+n; this.salvar(c,true); toast(n>1 ? `${n}× ${achar(id).nome} foram para o carrinho 🌸` : `${achar(id).nome} foi para o carrinho 🌸`); },
  mudar(id,d){ const c=this.ler(); c[id]=(c[id]||0)+d; if(c[id]<=0) delete c[id]; this.salvar(c); },
  remover(id){ const c=this.ler(); delete c[id]; this.salvar(c); },
  total(){ const c=this.ler(); return Object.keys(c).filter(achar).reduce((a,id)=>a+c[id],0); }
};
function atualizarBadge(pular){
  const n=Carrinho.total(), b=$('#badge-carrinho'), l=$('#link-carrinho');
  if(!b) return;
  b.textContent=n; b.hidden = n===0;
  l.setAttribute('aria-label', `Carrinho, ${n} ${n===1?'item':'itens'}`);
  if(pular){ b.classList.remove('pulo'); void b.offsetWidth; b.classList.add('pulo'); }
}

/* ---------- 4. CABEÇALHO E RODAPÉ ---------- */
function montarLayout(pagina){
  const nav=[['index.html','Início','inicio'],['produtos.html','Produtos','produtos'],['inspiracao.html','Inspiração','inspiracao'],['contato.html','Contato','contato']];
  const q=new URLSearchParams(location.search).get('q')||'';
  $('#site-header').innerHTML=`
  <a class="pular" href="#conteudo">Pular para o conteúdo</a>
  <div class="topo-wrap">
    <header class="topo">
      <a class="logo" href="index.html" aria-label="Sakura Color, página inicial"><span aria-hidden="true">桜</span><img src="img/logo-sakura.png" alt="" data-decorativa></a>
      <nav class="menu" id="menu" aria-label="Principal">
        ${nav.map(([h,t,k])=>`<a href="${h}" ${(k===pagina || (pagina==='produto' && k==='produtos'))?'aria-current="page"':''}>${t}</a>`).join('')}
      </nav>
      <form class="busca" role="search" action="produtos.html">
        ${ICONES.busca}
        <input id="campo-busca" name="q" type="search" placeholder="O que você procura?" aria-label="Buscar produtos" value="${esc(q)}">
      </form>
      <div class="icones">
        <a class="icone" href="perfil.html" aria-label="Meu espaço" ${pagina==='perfil'?'aria-current="page"':''}>${ICONES.perfil}</a>
        <a class="icone" href="carrinho.html" id="link-carrinho" aria-label="Carrinho" ${pagina==='carrinho'?'aria-current="page"':''}>${ICONES.carrinho}<span class="badge" id="badge-carrinho" aria-hidden="true" hidden>0</span></a>
        <button class="icone menu-btn" id="menu-btn" aria-label="Abrir menu" aria-expanded="false" aria-controls="menu">${ICONES.menu}</button>
      </div>
    </header>
  </div>`;

  $('#site-footer').innerHTML=`
  <footer class="rodape">
    <div class="rodape-marca"><span class="logo" aria-hidden="true">桜</span>Sakura Color</div>
    <nav class="links" aria-label="Rodapé">
      <button type="button" id="abrir-politica">Política de privacidade</button><span aria-hidden="true">•</span>
      <a href="contato.html#redes">Redes sociais</a><span aria-hidden="true">•</span>
      <span>© ${new Date().getFullYear()} Sakura Color</span>
    </nav>
    <small>Feito com 🌸 para quem ama criar.</small>
  </footer>
  <dialog class="dialogo" id="politica" aria-labelledby="pol-titulo">
    <h2 id="pol-titulo">Política de privacidade</h2>
    <p>Os dados enviados pelo formulário de contato são usados apenas para responder à sua mensagem.</p>
    <p>O seu carrinho, o seu nome e o seu mural de ideias ficam salvos somente neste navegador e não são enviados a nenhum servidor.</p>
    <button class="btn" data-fechar>Entendi</button>
  </dialog>`;

  const menu=$('#menu'), btn=$('#menu-btn');
  btn.addEventListener('click',()=>{ const aberto=menu.classList.toggle('aberto'); btn.setAttribute('aria-expanded',aberto); btn.setAttribute('aria-label',aberto?'Fechar menu':'Abrir menu'); });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && menu.classList.contains('aberto')){ menu.classList.remove('aberto'); btn.setAttribute('aria-expanded','false'); btn.focus(); }
    if(e.key==='/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){ e.preventDefault(); $('#campo-busca').focus(); }
  });
  const dlg=$('#politica');
  $('#abrir-politica').addEventListener('click',()=> dlg.showModal ? dlg.showModal() : dlg.setAttribute('open',''));
  dlg.addEventListener('click',e=>{ if(e.target.closest('[data-fechar]') || e.target===dlg) dlg.close(); });
  atualizarBadge();
}

/* ---------- 5. CARDS ---------- */
const cartaoProduto = p => `
  <article class="cartao produto" data-revelar>
    <a class="foto-produto" href="produto.html?id=${p.id}" tabindex="-1" aria-hidden="true">
      <span class="selo"><span>${p.icone}</span>${esc(p.selo)}</span>
      <img src="${p.img}" alt="" loading="lazy">
    </a>
    <h3><a href="produto.html?id=${p.id}">${esc(p.nome)}</a></h3>
    <p>${esc(p.desc)}</p>
    <div class="preco">${brl(p.preco)}</div>
    <div class="acoes-card">
      <button class="btn" data-add="${p.id}" data-acao="comprar">Comprar agora</button>
      <button class="btn btn-icone" data-add="${p.id}" aria-label="Adicionar ${esc(p.nome)} ao carrinho">${ICONES.carrinho}</button>
    </div>
  </article>`;

const cartaoMini = p => `
  <article class="cartao mini" data-revelar>
    <a class="foto-produto" href="produto.html?id=${p.id}" tabindex="-1" aria-hidden="true"><img src="${p.img}" alt="" loading="lazy"></a>
    <h3><a href="produto.html?id=${p.id}">${esc(p.nome)}</a></h3>
    <div class="linha-preco"><span class="preco">${brl(p.preco)}</span><button class="btn btn-pequeno" data-add="${p.id}">Adicionar</button></div>
  </article>`;

/* qualquer botão com data-add coloca no carrinho */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-add]'); if(!b) return;
  Carrinho.add(b.dataset.add);
  if(b.dataset.acao === 'comprar') setTimeout(()=>location.href='carrinho.html', 450);
});

/* ---------- 6. PÁGINAS ---------- */
const PAGINAS = {

  inicio(){
    $('#vendidos').innerHTML = ['koi-coloring','pen-touch-xf','pigma-pen-brush','koi-water','gelly-roll','quickie'].map(achar).map(cartaoMini).join('');
    petalas($('.hero .petalas'), 18);
  },

  produtos(){
    const params = new URLSearchParams(location.search);
    let cat = params.get('cat') || 'todos';
    const q = (params.get('q') || '').trim().toLowerCase();
    const filtros = $('#filtros'), lista = $('#lista');
    function render(){
      let itens = PRODUTOS.filter(p => cat==='todos' || p.cat===cat);
      if(q) itens = itens.filter(p => (p.nome+' '+p.desc+' '+p.tags.join(' ')).toLowerCase().includes(q));
      filtros.innerHTML = CATEGORIAS.map(([k,t]) => `<button class="chip" data-cat="${k}" aria-pressed="${k===cat}">${t}</button>`).join('')
        + `<span class="contador">${q?`Busca: “${esc(q)}” · `:''}${itens.length} ${itens.length===1?'produto':'produtos'}</span>`;
      lista.innerHTML = itens.length ? itens.map(cartaoProduto).join('')
        : `<div class="cartao aviso">Não encontramos nada${q?` para “${esc(q)}”`:''} nesta categoria. <a href="produtos.html">Ver todos os produtos</a></div>`;
      revelar();
    }
    filtros.addEventListener('click', e => {
      const b = e.target.closest('[data-cat]'); if(!b) return;
      cat = b.dataset.cat;
      const u = new URL(location); cat==='todos' ? u.searchParams.delete('cat') : u.searchParams.set('cat',cat);
      history.replaceState(null,'',u); render();
    });
    render();
  },

  produto(){
    const p = achar(new URLSearchParams(location.search).get('id'));
    const alvo = $('#produto');
    if(!p){
      document.title = 'Produto não encontrado · Sakura Color';
      alvo.innerHTML = `<div class="cartao aviso" style="margin-top:24px">Não encontramos este produto. <a href="produtos.html">Ver todos os produtos</a></div>`;
      $('#relacionados-cab').hidden = true;
      return;
    }
    document.title = `${p.nome} · Sakura Color`;
    const cat = CATEGORIAS.find(c => c[0]===p.cat)[1];
    const info = INFO_CATEGORIA[p.cat];
    let qtd = 1;
    alvo.innerHTML = `
      <nav class="trilha" aria-label="Você está em">
        <a href="index.html">Início</a><span aria-hidden="true">/</span>
        <a href="produtos.html">Produtos</a><span aria-hidden="true">/</span>
        <a href="produtos.html?cat=${p.cat}">${cat}</a><span aria-hidden="true">/</span>
        <span aria-current="page">${esc(p.nome)}</span>
      </nav>
      <div class="produto-detalhe">
        <div class="cartao galeria" data-revelar>
          <div class="foto-produto foto-grande">
            <span class="selo"><span aria-hidden="true">${p.icone}</span>${esc(p.selo)}</span>
            <img src="${p.img}" alt="${esc(p.nome)}">
          </div>
        </div>
        <div class="info-produto" data-revelar>
          <span class="olho olho-escuro">${cat}</span>
          <h1>${esc(p.nome)}</h1>
          <p class="desc">${esc(p.desc)}</p>
          <div class="tags">${p.tags.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>
          <div class="bloco-preco">
            <span class="preco">${brl(p.preco)}</span>
            ${p.preco>=60 ? `<small>ou 3x de ${brl(p.preco/3)} sem juros</small>` : `<small>à vista no Pix ou cartão</small>`}
          </div>
          <div class="compra">
            <div class="qtd qtd-grande">
              <button id="menos" aria-label="Diminuir quantidade">−</button>
              <span id="qtd" aria-live="polite">1</span>
              <button id="mais" aria-label="Aumentar quantidade">+</button>
            </div>
            <button class="btn btn-grande" id="comprar">Comprar agora</button>
            <button class="btn btn-icone btn-icone-grande" id="adicionar" aria-label="Adicionar ao carrinho">${ICONES.carrinho}</button>
          </div>
          <ul class="garantias">
            <li><span aria-hidden="true">🚚</span> Frete grátis em compras acima de ${brl(FRETE_GRATIS)}</li>
            <li><span aria-hidden="true">🔒</span> Compra segura</li>
            <li><span aria-hidden="true">🌸</span> Qualidade Sakura desde 1921</li>
          </ul>
          <div class="detalhes">
            <details open><summary>Ideal para</summary><p>${info.ideal}</p></details>
            <details><summary>Como usar</summary><p>${info.uso}</p></details>
            <details><summary>Entrega e trocas</summary><p>Enviamos para todo o Brasil. Você pode desistir da compra ou pedir troca em até 7 dias após o recebimento.</p></details>
          </div>
        </div>
      </div>`;
    const mostrarQtd = () => $('#qtd').textContent = qtd;
    $('#menos').addEventListener('click', ()=>{ if(qtd>1){ qtd--; mostrarQtd(); } });
    $('#mais').addEventListener('click', ()=>{ if(qtd<20){ qtd++; mostrarQtd(); } });
    $('#adicionar').addEventListener('click', ()=> Carrinho.add(p.id, qtd));
    $('#comprar').addEventListener('click', ()=>{ Carrinho.add(p.id, qtd); setTimeout(()=>location.href='carrinho.html', 450); });
    const mesmos = PRODUTOS.filter(x => x.cat===p.cat && x.id!==p.id);
    const outros = PRODUTOS.filter(x => x.cat!==p.cat);
    $('#relacionados').innerHTML = [...mesmos, ...outros].slice(0,3).map(cartaoMini).join('');
  },

  carrinho(){
    const itensEl = $('#itens');
    function render(){
      const c = Carrinho.ler(), ids = Object.keys(c).filter(achar);
      let sub=0, qtd=0;
      itensEl.innerHTML = ids.length ? ids.map(id => {
        const p=achar(id), n=c[id]; sub+=p.preco*n; qtd+=n;
        return `<article class="cartao item-carrinho">
          <a class="foto-produto" href="produto.html?id=${id}"><img src="${p.img}" alt="${esc(p.nome)}"></a>
          <div><h3>${esc(p.nome)}</h3><p>${esc(p.desc)}</p><div class="tags">${p.tags.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div></div>
          <div class="lado">
            <div class="qtd"><button data-mudar="${id}" data-d="-1" aria-label="Diminuir ${esc(p.nome)}">−</button><span>${n}</span><button data-mudar="${id}" data-d="1" aria-label="Aumentar ${esc(p.nome)}">+</button></div>
            <div class="preco">${brl(p.preco*n)}</div>
            <button class="remover" data-del="${id}">${ICONES.lixo} Remover</button>
          </div>
        </article>`;
      }).join('') : `<div class="cartao carrinho-vazio">
          <div class="flor" aria-hidden="true">桜</div>
          <h3>Seu carrinho está vazio</h3>
          <p>Que tal começar pelos nossos mais vendidos?</p>
          <a class="btn" href="produtos.html">Explorar produtos</a>
        </div>`;
      const frete = !qtd ? 0 : (sub >= FRETE_GRATIS ? 0 : FRETE);
      const falta = FRETE_GRATIS - sub;
      $('#frete-info').innerHTML = !qtd ? `Frete grátis em compras acima de <strong>${brl(FRETE_GRATIS)}</strong>.`
        : (falta>0 ? `Faltam <strong>${brl(falta)}</strong> para o frete grátis.` : `<strong>Você ganhou frete grátis!</strong> 🌸`)
        + `<div class="frete-barra" aria-hidden="true"><span style="width:${Math.min(100,sub/FRETE_GRATIS*100)}%"></span></div>`;
      $('#r-qtd').textContent = `Produtos (${qtd} ${qtd===1?'item':'itens'})`;
      $('#r-sub').textContent = brl(sub);
      $('#r-frete').textContent = !qtd ? '—' : (frete ? brl(frete) : 'Grátis');
      $('#r-total').textContent = brl(sub+frete);
    }
    itensEl.addEventListener('click', e => {
      const m=e.target.closest('[data-mudar]'), d=e.target.closest('[data-del]');
      if(m) Carrinho.mudar(m.dataset.mudar, +m.dataset.d);
      if(d) Carrinho.remover(d.dataset.del);
    });
    window.addEventListener('carrinho', render);
    $('#sugestoes').innerHTML = ['pigma-holder','pen-touch','retrico'].map(achar).map(cartaoMini).join('');
    $('#salvar-fav').addEventListener('click', ()=>{ localStorage.setItem('sakura_favorito', JSON.stringify(Carrinho.ler())); toast('Carrinho salvo como favorito 💗'); });
    $('#finalizar').addEventListener('click', ()=> toast(Carrinho.total() ? 'Pedido de demonstração: pagamento ainda não conectado' : 'Seu carrinho está vazio'));
    render();
  },

  contato(){
    const form=$('#form'), ok=$('#ok'), whats=$('#whats');
    whats.addEventListener('input', ()=>{
      const d = whats.value.replace(/\D/g,'').slice(0,11);
      whats.value = d.length>10 ? `(${d.slice(0,2)}) ${d.slice(2,7)}-${d.slice(7)}`
        : d.length>6 ? `(${d.slice(0,2)}) ${d.slice(2,6)}-${d.slice(6)}`
        : d.length>2 ? `(${d.slice(0,2)}) ${d.slice(2)}` : d;
    });
    const regras = [
      ['nome',   v => v.trim().split(/\s+/).length>=2,      'Informe nome e sobrenome.'],
      ['email',  v => /^\S+@\S+\.\S+$/.test(v),             'Informe um e-mail válido.'],
      ['whats',  v => !v || v.replace(/\D/g,'').length>=10, 'Informe DDD + número, ou deixe em branco.'],
      ['assunto',v => v!=='',                               'Selecione um assunto.'],
      ['msg',    v => v.trim().length>=10,                  'Escreva pelo menos 10 caracteres.']
    ];
    form.addEventListener('submit', e => {
      e.preventDefault(); ok.hidden=true;
      let primeiro=null;
      regras.forEach(([id,fn,msg]) => {
        const el=document.getElementById(id), ruim=!fn(el.value);
        el.closest('label').querySelector('.erro').textContent = ruim ? msg : '';
        el.setAttribute('aria-invalid', ruim);
        if(ruim && !primeiro) primeiro=el;
      });
      if(primeiro){ primeiro.focus(); return; }
      ok.hidden=false; form.reset(); toast('Mensagem enviada! 🌸');
    });
  },

  perfil(){
    const ler = (k,f) => { try{ return JSON.parse(localStorage.getItem(k)) ?? f; }catch{ return f; } };
    let nome = localStorage.getItem('sakura_nome') || 'Aya';
    const sa=$('#saudacao'), btn=$('#editar');
    const mostrar = () => sa.textContent = `Olá, ${nome}!`;
    mostrar();
    btn.addEventListener('click', ()=>{
      if(btn.dataset.edit){
        const v=$('#in-nome').value.trim(); if(v) nome=v.slice(0,30);
        localStorage.setItem('sakura_nome',nome); mostrar();
        btn.textContent='Editar perfil'; delete btn.dataset.edit; toast('Perfil atualizado'); return;
      }
      sa.innerHTML=`<input id="in-nome" aria-label="Seu nome" maxlength="30" value="${esc(nome)}">`;
      btn.textContent='Salvar'; btn.dataset.edit='1'; $('#in-nome').focus();
    });
    sa.addEventListener('keydown', e => { if(e.key==='Enter') btn.click(); });
    const legendas=['Próximo projeto','Material desejado','Técnica para testar','Ideia livre'];
    let slots = ler('sakura_slots',['','','','']);
    const render = () => $('#slots').innerHTML = slots.map((s,i) => s
      ? `<button class="slot cheio" data-i="${i}" aria-label="Remover: ${esc(s)}"><small>${legendas[i]}</small><span>${esc(s)}</span><em>Clique para remover</em></button>`
      : `<button class="slot" data-i="${i}" aria-label="Adicionar ${legendas[i]}"><span class="mais" aria-hidden="true">+</span><small>${legendas[i]}</small></button>`
    ).join('');
    $('#slots').addEventListener('click', e => {
      const b=e.target.closest('.slot'); if(!b) return; const i=+b.dataset.i;
      if(slots[i]){ if(confirm(`Remover "${slots[i]}"?`)) slots[i]=''; }
      else { const t=prompt(`${legendas[i]}: o que você quer guardar aqui?`); if(t && t.trim()) slots[i]=t.trim().slice(0,60); }
      localStorage.setItem('sakura_slots', JSON.stringify(slots)); render();
    });
    render();
  }
};

/* ---------- 7. INICIALIZAÇÃO ---------- */
const pagina = document.body.dataset.pagina;
montarLayout(pagina);
PAGINAS[pagina]?.();
document.querySelectorAll('.cabecalho-pagina .petalas').forEach(el => petalas(el, 8));
checarImagens();
revelar();
