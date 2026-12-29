/* ==========================================================================
   DADOS DA LOJA E PRODUTOS
   Este é o único lugar para editar conteúdo da loja.
   Projeto de portfólio: loja, contatos, produtos e avaliações são fictícios.
   ========================================================================== */
const LOJA = {
  nome: "Miralume Joalheria e Ótica",
  cidade: "Serra Clara",
  uf: "RS",
  endereco: "Rua do Lampião, 48, Centro",
  // Em um site real, use país + DDD + número, só dígitos. Vazio, o WhatsApp abre
  // com a mensagem pronta e pede para escolher o contato, sem chamar ninguém.
  whatsapp: "",
  whatsappExibicao: "(51) 90000-0000",
  instagram: "@casamiralume.exemplo",
  horario: "Segunda a sexta, 9h às 18h30. Sábado, 9h às 13h.",
  historia: "A Miralume começou em 1998, na oficina de ourives do seu Anselmo. Em 2009, a filha Clarice abriu a ótica na sala ao lado. Hoje, as duas dividem a mesma vitrine.",
  prazoOculos: "7 dias úteis",
  // O endereço é fictício, então o mapa abre só o estado
  linkMapa: "https://www.google.com/maps/search/?api=1&query=Rio%20Grande%20do%20Sul%2C%20Brasil",
  tambem: ["Relógios de parede", "Correntes para óculos", "Porta-joias", "Cartão-presente"],

  // Mensagens prontas dos botões gerais
  mensagens: {
    geral: "Olá! Vim pelo site e gostaria de um atendimento.",
    presente: "Olá! Quero ajuda para escolher um presente. É para:",
    aliancas: "Olá! Quero conhecer os modelos de alianças e saber como tirar a medida.",
    receita: "Olá! Tenho uma receita de óculos e gostaria de um orçamento. Vou enviar a foto.",
    duvida: "Olá! Tenho uma dúvida que não encontrei no site:",
    final: "Olá! Vi o site e estou procurando:"
  },

  // ativo: false esconde a categoria da página
  categorias: [
    { id: "joias", nome: "Joias", ativo: true, imagem: "categoria-joias.webp",
      mensagem: "Olá! Quero ver as joias disponíveis na loja." },
    { id: "relogios", nome: "Relógios", ativo: true, imagem: "categoria-relogios.webp",
      mensagem: "Olá! Estou procurando um relógio. Quais modelos vocês têm?" },
    { id: "grau", nome: "Óculos de grau", ativo: true, imagem: "categoria-oculos-de-grau.webp",
      mensagem: "Olá! Quero ver armações para óculos de grau." },
    { id: "sol", nome: "Óculos de sol", ativo: true, imagem: "categoria-oculos-de-sol.webp",
      mensagem: "Olá! Quero ver os óculos de sol disponíveis." },
    { id: "aliancas", nome: "Alianças", ativo: true, imagem: "categoria-aliancas.webp",
      mensagem: "Olá! Quero ver modelos de alianças." }
  ],

  produtos: [
    { nome: "Gargantilha Copa", detalhe: "Prata 925", categoria: "joias",
      imagem: "gargantilha-arvore-da-vida.webp",
      alt: "Gargantilha prateada com pingente redondo vazado em forma de árvore.",
      mensagem: "Olá! Vi no site a gargantilha Copa, em prata 925. Ela está disponível?" },
    { nome: "Óculos de sol Veraneio", detalhe: "Metal dourado, lentes verdes", categoria: "sol",
      imagem: "oculos-de-sol.webp",
      alt: "Óculos de sol redondos com armação dourada fina e lentes verdes.",
      mensagem: "Olá! Vi no site os óculos de sol Veraneio. Posso provar na loja?" },
    { nome: "Brinco Orvalho", detalhe: "Prata 925 e zircônia", categoria: "joias",
      imagem: "brinco-ponto-de-luz.webp",
      alt: "Par de brincos pequenos com uma pedra clara, sobre um bloco de pedra verde.",
      mensagem: "Olá! Vi no site o brinco Orvalho, em prata 925. Ele está disponível?" },
    { nome: "Relógio Meridiano", detalhe: "Mostrador claro, pulseira de couro", categoria: "relogios",
      imagem: "relogio-de-pulso.webp",
      alt: "Relógio de pulso com mostrador branco e pulseira de couro preta.",
      mensagem: "Olá! Vi no site o relógio Meridiano. Ele vem em outras cores de pulseira?" },
    { nome: "Armação Tarumã", detalhe: "Acetato tartaruga", categoria: "grau",
      imagem: "armacao-grau.webp",
      alt: "Armação de óculos de grau em acetato tartaruga.",
      mensagem: "Olá! Vi no site a armação Tarumã. Quero um orçamento com lentes de grau." },
    { nome: "Alianças Enlace", detalhe: "Ouro 18k, dois tons", categoria: "aliancas",
      imagem: "aliancas-par.webp",
      alt: "Par de alianças em dois tons, dourado e prateado, sobre tecido branco.",
      mensagem: "Olá! Vi no site as alianças Enlace. Como faço para tirar a medida?" }
  ],

  servicos: [
    { nome: "Ajuste de óculos", texto: "Na hora, sem marcar." },
    { nome: "Conserto de joias", texto: "Solda, polimento e troca de fecho. Orçamento antes de começar." },
    { nome: "Relógios", texto: "Troca de bateria e de pulseira no balcão." },
    { nome: "Gravação em alianças", texto: "Nomes ou data, em até 3 dias úteis." },
    { nome: "Cartão-presente", texto: "Você escolhe o valor e a pessoa escolhe a peça." }
  ],

  // Fictícias. Em um site real, use só avaliações verdadeiras.
  avaliacoes: [
    { texto: "Levei a aliança da minha avó para ajustar. Voltou no tamanho certo e com o mesmo jeito.", autor: "Marina R." },
    { texto: "Mandei a receita pelo WhatsApp e já cheguei com três armações separadas para provar.", autor: "Jonas P." },
    { texto: "Eu não fazia ideia do que dar para minha mãe. Saí de lá com o presente embrulhado.", autor: "Beatriz L." }
  ],

  perguntas: [
    { p: "Consigo saber se uma peça está disponível antes de ir?",
      r: "Sim. Chame no WhatsApp com o nome da peça ou uma foto parecida. Se estiver na loja, dá para reservar por 24 horas." },
    { p: "Quais formas de pagamento a loja aceita?",
      r: "Pix, dinheiro e cartões de débito e crédito. O parcelamento é combinado na compra." },
    { p: "Preciso de receita para fazer óculos de grau?",
      r: "Sim, leve a receita do seu oftalmologista. Para óculos de sol sem grau, não precisa." },
    { p: "Em quanto tempo os óculos ficam prontos?",
      r: "Em média, 7 dias úteis. Algumas lentes levam mais tempo, e o prazo é confirmado no pedido." },
    { p: "Posso trocar um presente?",
      r: "Sim, em até 30 dias, com a peça sem uso e a etiqueta. Peças gravadas ou feitas sob medida não têm troca por escolha." }
  ]
};

/* ==========================================================================
   FUNCIONAMENTO
   ========================================================================== */
(() => {
  "use strict";

  const PASTA = "assets/img/";
  const $ = (s, raiz = document) => raiz.querySelector(s);
  const $$ = (s, raiz = document) => [...raiz.querySelectorAll(s)];

  /* Cria um elemento. Texto sempre entra como texto, nunca como HTML. */
  function el(tag, attrs = {}, ...filhos) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    n.append(...filhos.flat());
    return n;
  }

  const linkWhats = (msg) => `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(msg)}`;

  function linkExterno(a, href) {
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
  }

  function whats(attrs, msg, ...filhos) {
    const a = el("a", attrs, ...filhos);
    linkExterno(a, linkWhats(msg));
    return a;
  }

  /* ---------- Textos e links fixos ---------- */
  const campos = { ...LOJA, cidadeUf: `${LOJA.cidade}, ${LOJA.uf}` };
  $$("[data-campo]").forEach((n) => { n.textContent = campos[n.dataset.campo]; });
  $$("[data-wa]").forEach((a) => linkExterno(a, linkWhats(LOJA.mensagens[a.dataset.wa])));
  $$("[data-mapa]").forEach((a) => linkExterno(a, LOJA.linkMapa));

  /* ---------- Listas ---------- */
  const lista = (nome) => $(`[data-lista="${nome}"]`);
  const ativas = LOJA.categorias.filter((c) => c.ativo);

  // Categorias em pares: duas lentes e uma ponte. A que sobra vira um anel com pedra.
  for (let i = 0; i < ativas.length; i += 2) {
    const par = ativas.slice(i, i + 2).map((c) =>
      whats({ class: "lente", "aria-label": `${c.nome}: perguntar no WhatsApp` }, c.mensagem,
        el("span", { class: "lente__aro" },
          el("img", { src: PASTA + c.imagem, alt: "", width: 480, height: 480, loading: "lazy", decoding: "async" })),
        el("span", { class: "lente__nome" }, c.nome)));
    lista("categorias").append(el("div", { class: par.length === 2 ? "par" : "par par--anel" }, par));
  }

  lista("produtos").append(...LOJA.produtos.map((p) =>
    el("li", { class: "produto", "data-categoria": p.categoria },
      el("img", { src: PASTA + p.imagem, alt: p.alt, width: 800, height: 800, loading: "lazy", decoding: "async" }),
      el("div", { class: "produto__texto" },
        el("h3", {}, p.nome),
        el("p", {}, p.detalhe),
        whats({ class: "link produto__acao", "aria-label": `Consultar no WhatsApp: ${p.nome}` }, p.mensagem,
          "Consultar no WhatsApp")))));

  lista("servicos").append(...LOJA.servicos.map((s) =>
    el("div", {}, el("dt", {}, s.nome), el("dd", {}, s.texto))));

  lista("tambem").append(...LOJA.tambem.map((t) => el("li", {}, t)));

  lista("avaliacoes").append(...LOJA.avaliacoes.map((a) =>
    el("li", {}, el("blockquote", {}, a.texto), ...(a.autor ? [el("cite", {}, a.autor)] : []))));

  // <details name> já garante teclado e uma resposta aberta por vez
  lista("perguntas").append(...LOJA.perguntas.map((q) =>
    el("details", { name: "duvidas" }, el("summary", {}, q.p), el("p", {}, q.r))));

  /* ---------- Filtro da vitrine ---------- */
  const comProduto = ativas.filter((c) => LOJA.produtos.some((p) => p.categoria === c.id));
  const filtros = [{ id: "todos", nome: "Todas" }, ...comProduto].map((c, i) =>
    el("button", { type: "button", "data-filtro": c.id, "aria-pressed": String(i === 0) }, c.nome));
  lista("filtros").append(...filtros);
  lista("filtros").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    filtros.forEach((f) => f.setAttribute("aria-pressed", String(f === b)));
    let total = 0;
    $$(".produto").forEach((p) => {
      p.hidden = b.dataset.filtro !== "todos" && p.dataset.categoria !== b.dataset.filtro;
      if (!p.hidden) total += 1;
    });
    $("[data-status-filtro]").textContent = `${total} ${total === 1 ? "peça" : "peças"} em ${b.textContent}`;
  });

  /* ---------- Menu no celular ---------- */
  const abrir = $(".topo__abrir");
  const topo = $(".topo");
  function menu(aberto) {
    topo.classList.toggle("topo--aberto", aberto);
    abrir.setAttribute("aria-expanded", String(aberto));
    $(".so-leitor", abrir).textContent = aberto ? "Fechar menu" : "Abrir menu";
  }
  abrir.addEventListener("click", () => menu(abrir.getAttribute("aria-expanded") !== "true"));
  $("#menu").addEventListener("click", (e) => { if (e.target.closest("a")) menu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && topo.classList.contains("topo--aberto")) { menu(false); abrir.focus(); }
  });
  document.addEventListener("click", (e) => { if (!topo.contains(e.target)) menu(false); });

  /* ---------- Botão flutuante ----------
     Some sempre que outro botão de WhatsApp, o mapa ou o rodapé está na tela,
     para não repetir a ação nem cobrir conteúdo. */
  const flutuante = $(".flutuante");
  const visiveis = new Set();
  const olho = new IntersectionObserver((entradas) => {
    entradas.forEach((x) => (x.isIntersecting ? visiveis.add(x.target) : visiveis.delete(x.target)));
    flutuante.classList.toggle("flutuante--visivel", visiveis.size === 0);
  });
  $$("main .botao, main [data-wa], main .lente, .produto__acao, .rodape").forEach((n) => olho.observe(n));

  /* ---------- Dados estruturados ---------- */
  const dados = {
    "@context": "https://schema.org",
    "@type": "JewelryStore",
    name: LOJA.nome,
    address: {
      "@type": "PostalAddress",
      streetAddress: LOJA.endereco,
      addressLocality: LOJA.cidade,
      addressRegion: LOJA.uf,
      addressCountry: "BR"
    }
  };
  if (LOJA.whatsapp) dados.telephone = `+${LOJA.whatsapp}`;
  document.head.append(el("script", { type: "application/ld+json" }, JSON.stringify(dados)));
})();
