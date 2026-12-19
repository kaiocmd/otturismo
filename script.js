/**
 * OTTURISMO – script.js
 * ─────────────────────────────────────────────────────────────
 * ⚙️  CONFIGURAÇÃO: altere apenas a constante abaixo
 * ─────────────────────────────────────────────────────────────
 */

// ⚠️ Número do WhatsApp com DDI + DDD (sem espaços ou traços)
const WHATSAPP_NUMBER = "5581997858972";

/**
 * Gera o link do WhatsApp com mensagem personalizada para cada destino.
 * @param {string} destino - Nome do destino turístico
 * @returns {string} URL do WhatsApp
 */
function gerarLinkWhatsApp(destino) {
  const mensagem = encodeURIComponent(
    `Olá! Tenho interesse no pacote para ${destino} e gostaria de mais informações.`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${mensagem}`;
}

/* ═══════════════════════════════════════════════════════════
   DADOS DOS PACOTES
   Para adicionar/editar pacotes, mexa apenas neste array.

   Campos de cada pacote:
   destino, estado, imagem, badge (data no canto da foto),
   duracao (data + tipo da viagem), saida (horário de saída – opcional),
   descricao (frase curta – opcional), inclusos (lista ✅ – opcional),
   naoInclusos (lista ❌ – opcional), preco (à vista),
   parcelas (ex.: "ou 10x R$ 23,00 no cartão" – opcional), esgotado.
═══════════════════════════════════════════════════════════ */
const pacotes = [

  {
    destino: "Papangu De Bezerros",
    estado: "PE",
    imagem: "images/bezerros.png",
    duracao: "Domingo de Carnaval",
    badge: "07/02/2027",
    descricao: "1º lote até 03/01/2027.",
    inclusos: [
      "Café da manhã em todas as modalidades",
      "Open Bar – R$ 150 (ou 10x R$ 19): cerveja Budweiser, caipirinha, shot e água + abadá e copo personalizado",
      "Social – R$ 110 (ou 10x R$ 14): só o café da manhã"
    ],
    preco: "R$ 110,00",
    esgotado: false
  },
  {
    destino: "Ilha de Santo Aleixo",
    estado: "PE",
    imagem: "images/santo.png",
    duracao: "Bate e volta · Feriado de Carnaval",
    saida: "Saída às 05h",
    badge: "09/02/2027",
    descricao: "Paraíso natural e praias deslumbrantes. Experiência inesquecível!",
    inclusos: ["Café da manhã nordestino"],
    preco: "R$ 190,00",
    parcelas: "ou 10x R$ 23,00 no cartão",
    esgotado: false
  },
  {
    destino: "Vale Do Catimbau",
    estado: "PE",
    imagem: "images/catimbau.png",
    duracao: "20 e 21/03 · 2 dias",
    saida: "Saída às 05h",
    badge: "20/03",
    descricao: "Castelo de Pesqueira + Vale do Catimbau",
    inclusos: [
      "Hospedagem",
      "Almoço do 1º dia, janta e café do 2º dia",
      "Almoço na Casa do Nativo",
      "Transporte ida e volta e guia credenciado",
      "Luau com voz e violão ao vivo ao redor da fogueira",
      "Sorteios"
    ],
    preco: "R$ 700,00",
    parcelas: "ou 10x R$ 85,00 no cartão",
    esgotado: false
  },
  {
    destino: "São Benedito Do Sul",
    estado: "PE",
    imagem: "images/benedito.png",
    duracao: "1 dia",
    saida: "Saída às 05h",
    badge: "21/04",
    descricao: "Cidade das águas e da agroecologia: natureza exuberante, cachoeiras e rios.",
    inclusos: [],
    preco: "R$ 250,00",
    parcelas: "ou 10x R$ 31,00 no cartão",
    esgotado: false
  },
  {
    destino: "Praia Dos Carneiros",
    estado: "PE",
    imagem: "images/carneiros.png",
    duracao: "Bate e volta",
    saida: "Saída às 05h",
    badge: "25/04",
    descricao: "Paraíso natural e praias deslumbrantes. Experiência inesquecível!",
    inclusos: ["Café da manhã"],
    preco: "R$ 190,00",
    parcelas: "ou 10x R$ 23,00 no cartão",
    esgotado: false
  },
  {
    destino: "Bonito",
    estado: "PE",
    imagem: "images/bonito.png",
    duracao: "22 e 23/05 · 2 dias com acampamento",
    saida: "Saída às 05h",
    badge: "22/05",
    descricao: "",
    inclusos: [
      "Café da manhã nordestino",
      "Taxas das trilhas",
      "Diária do acampamento",
      "Guia credenciado",
      "Sorteios"
    ],
    naoInclusos: ["Almoço", "Barraca de acampamento"],
    preco: "R$ 370,00",
    parcelas: "ou 10x R$ 45,00 no cartão",
    esgotado: false
  },
  {
    destino: "Vale Do Catimbau",
    estado: "PE",
    imagem: "images/catimbau2.png",
    duracao: "01 e 02/05 · 2 dias",
    saida: "Saída às 05h",
    badge: "01/05",
    descricao: "Castelo de Pesqueira + Vale do Catimbau",
    inclusos: [
      "Hospedagem",
      "Almoço do 1º dia, janta e café do 2º dia",
      "Almoço na Casa do Nativo",
      "Transporte ida e volta e guia credenciado",
      "Luau com voz e violão ao vivo ao redor da fogueira",
      "Sorteios"
    ],
    preco: "R$ 700,00",
    parcelas: "ou 10x R$ 85,00 no cartão",
    esgotado: false
  },
  {
    destino: "Festival de Garanhuns",
    estado: "PE",
    imagem: "images/garanhuns.png",
    duracao: "24 e 25/07 · 2 dias",
    badge: "24/07",
    descricao: "Atrações: Raça Negra, Alexandre Pires e Thiaguinho.",
    inclusos: [
      "Hospedagem",
      "Café nordestino do 1º dia",
      "Roteiro de pontos turísticos e translado pela cidade",
      "Sorteios e muito mais"
    ],
    preco: "R$ 450,00",
    parcelas: "ou 10x R$ 55,00 no cartão",
    esgotado: false
  },
  {
    destino: "Salvador",
    estado: "BA",
    imagem: "images/salvador.png",
    duracao: "12 a 15/11 · 3 dias de viagem",
    saida: "Saída 12/11 · retorno 15/11",
    badge: "12/11 a 15/11",
    descricao: "História, cultura, cores e alegria te esperam!",
    inclusos: [
      "Ônibus poltrona leito na ida e na volta",
      "Café da manhã",
      "Pelourinho, Elevador Lacerda, Farol da Barra e Igreja do Senhor do Bonfim",
      "Tour pelo Centro Histórico"
    ],
    preco: "R$ 1.350,00",
    parcelas: "ou 10x R$ 158,00 no cartão",
    esgotado: false
  },
];

/* ═══════════════════════════════════════════════════════════
   DADOS DOS DEPOIMENTOS
═══════════════════════════════════════════════════════════ */
const depoimentos = [
  {
    texto: "Viagem perfeita para Porto de Galinhas! Tudo organizado nos mínimos detalhes. A equipe da Otturismo é incrível, super atenciosa do início ao fim!",
    nome: "Ana Paula S.",
    origem: "Recife, PE",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    estrelas: 5,
  },
  {
    texto: "Já viajei 3 vezes com a Otturismo e cada uma foi melhor que a anterior. O custo-benefício é impossível de bater. Indico pra todo mundo!",
    nome: "Carlos Mendes",
    origem: "Caruaru, PE",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    estrelas: 5,
  },
  {
    texto: "Fui com minha família para Maceió e foi simplesmente perfeito. Hotel excelente, traslado pontual, passeios organizados. Voltaremos com certeza!",
    nome: "Fernanda Lima",
    origem: "Paulista, PE",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    estrelas: 5,
  },
  {
    texto: "Contratei pelo WhatsApp mesmo, foi super fácil e prático. Em menos de uma hora já tinha tudo resolvido. Adorei o atendimento personalizado!",
    nome: "Ricardo Souza",
    origem: "Olinda, PE",
    avatar: "https://randomuser.me/api/portraits/men/65.jpg",
    estrelas: 5,
  },
  {
    texto: "Salvador foi um sonho realizado! Os guias locais da Otturismo conhecem cada cantinho. Experiência autêntica e inesquecível.",
    nome: "Mariana Costa",
    origem: "João Pessoa, PB",
    avatar: "https://randomuser.me/api/portraits/women/25.jpg",
    estrelas: 5,
  },
];

/* ═══════════════════════════════════════════════════════════
   DADOS DO FAQ
═══════════════════════════════════════════════════════════ */
const faqItems = [
  {
    pergunta: "Como funciona o processo de compra?",
    resposta:
      "É super simples! Entre em contato pelo WhatsApp, escolha seu destino e período. Após a confirmação, você recebe todas as informações e pode parcelar em até 12x no cartão.",
  },
  {
    pergunta: "Como funciona o transporte durante a viagem?",
    resposta:
      "Nossas viagens são realizadas em ônibus confortáveis, com saídas programadas. Todo o transporte já está incluso no pacote, garantindo praticidade e segurança do início ao fim da viagem.",
  },
  {
    pergunta: "É possível personalizar o roteiro?",
    resposta:
      "Com certeza! Trabalhamos com roteiros sob medida para famílias, casais, grupos de amigos ou viagens corporativas. Basta nos contar seus interesses.",
  },
  {
    pergunta: "Qual é a política de cancelamento?",
    resposta:
      "Cancelamentos com mais de 15 dias de antecedência têm reembolso integral. Entre 7 e 15 dias, 50% de reembolso. Abaixo de 7 dias, sem reembolso. Recomendamos seguro viagem.",
  },
  {
    pergunta: "Os pacotes já incluem hospedagem?",
    resposta:
      "Sim! Nossos pacotes incluem hospedagem selecionada para garantir conforto e uma boa experiência durante a viagem. Os detalhes de cada hospedagem são informados no momento do atendimento.",
  },
  {
    pergunta: "Como entro em contato fora do horário comercial?",
    resposta:
      "Você pode nos enviar mensagem pelo WhatsApp a qualquer hora! Retornamos em até 8 horas. Para emergências durante a viagem, temos um número de plantão exclusivo para clientes.",
  },
];

/* ═══════════════════════════════════════════════════════════
   RENDERIZAÇÃO – CARDS DE PACOTES
═══════════════════════════════════════════════════════════ */
function renderizarPacotes() {
  const grid = document.getElementById("cardsGrid");
  if (!grid) return;

  pacotes.forEach((p, index) => {
    const itensInclusos = (p.inclusos || []).filter(Boolean);
    const itensNaoInclusos = (p.naoInclusos || []).filter(Boolean);
    const card = document.createElement("article");
    // Adiciona a classe "sold-out" automaticamente quando p.esgotado === true
    card.className = `package-card reveal${p.esgotado ? " sold-out" : ""}`;
    card.style.transitionDelay = `${index * 0.08}s`;

    // Botão WhatsApp: quando esgotado, vira um <span> (não é link) para
    // ficar 100% sem interação — não navega, não abre aba, não responde a clique.
    const botaoHTML = p.esgotado
      ? `<span class="card-btn card-btn-disabled" aria-disabled="true">
          <i class="fab fa-whatsapp"></i>
          Pacote Esgotado
        </span>`
      : `<a 
          href="${gerarLinkWhatsApp(p.destino)}" 
          target="_blank" 
          class="card-btn"
          aria-label="Reservar pacote para ${p.destino}"
        >
          <i class="fab fa-whatsapp"></i>
          Reservar Agora
        </a>`;

    card.innerHTML = `
      <div class="card-img-wrapper">
        <img 
          src="${p.imagem}" 
          alt="Foto de ${p.destino}" 
          loading="lazy"
        />
        <span class="card-badge">${p.badge}</span>
      </div>

      <div class="card-body">
        <h3 class="card-destination">${p.destino}</h3>
        <p class="card-state"><i class="fas fa-map-marker-alt"></i> ${p.estado}</p>

        <div class="card-info">
          <span class="card-info-item">
            <i class="fas fa-calendar-alt"></i> ${p.duracao}
          </span>
          ${p.saida ? `<span class="card-info-item"><i class="fas fa-clock"></i> ${p.saida}</span>` : ""}
        </div>

        ${p.descricao ? `<p class="card-desc">${p.descricao}</p>` : ""}

        ${
          itensInclusos.length || itensNaoInclusos.length
            ? `<ul class="card-inclusos">
                ${itensInclusos.map((item) => `<li>✅ ${item}</li>`).join("")}
                ${itensNaoInclusos.map((item) => `<li>❌ ${item}</li>`).join("")}
              </ul>`
            : ""
        }

        <div class="card-price-row">
          <div>
            <span class="card-from">A partir de</span>
            <div class="card-price">${p.preco}</div>
            <span class="card-price-sub">à vista, por pessoa</span>
            ${p.parcelas ? `<span class="card-parcelas">${p.parcelas}</span>` : ""}
          </div>
        </div>

        <!-- Botão WhatsApp com mensagem dinâmica (ou "Pacote Esgotado") -->
        ${botaoHTML}
      </div>
    `;

    grid.appendChild(card);
  });
}

/* ═══════════════════════════════════════════════════════════
   RENDERIZAÇÃO – DEPOIMENTOS
═══════════════════════════════════════════════════════════ */
function renderizarDepoimentos() {
  const track = document.getElementById("testimonialsTrack");
  const dotsContainer = document.getElementById("testDots");
  if (!track || !dotsContainer) return;

  depoimentos.forEach((d, i) => {
    // Card
    const card = document.createElement("div");
    card.className = "testimonial-card reveal";
    card.innerHTML = `
      <div class="test-stars">${"★".repeat(d.estrelas)}</div>
      <p class="test-text">"${d.texto}"</p>
      <div class="test-author">
        <img src="${d.avatar}" alt="${d.nome}" class="test-avatar" loading="lazy"/>
        <div>
          <p class="test-name">${d.nome}</p>
          <p class="test-origin"><i class="fas fa-map-marker-alt"></i> ${d.origem}</p>
        </div>
      </div>
    `;
    track.appendChild(card);

    // Dot de navegação
    const dot = document.createElement("button");
    dot.className = `dot ${i === 0 ? "active" : ""}`;
    dot.setAttribute("aria-label", `Depoimento ${i + 1}`);
    dot.addEventListener("click", () => {
      const cards = track.querySelectorAll(".testimonial-card");
      if (cards[i]) {
        cards[i].scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
      }
      dotsContainer.querySelectorAll(".dot").forEach((d, di) => {
        d.classList.toggle("active", di === i);
      });
    });
    dotsContainer.appendChild(dot);
  });
}

/* ═══════════════════════════════════════════════════════════
   RENDERIZAÇÃO – FAQ
═══════════════════════════════════════════════════════════ */
function renderizarFaq() {
  const lista = document.getElementById("faqList");
  if (!lista) return;

  faqItems.forEach((item) => {
    const el = document.createElement("div");
    el.className = "faq-item reveal";

    el.innerHTML = `
      <button class="faq-question">
        ${item.pergunta}
        <i class="fas fa-chevron-down"></i>
      </button>
      <div class="faq-answer">
        <p>${item.resposta}</p>
      </div>
    `;

    // Toggle abrir/fechar
    el.querySelector(".faq-question").addEventListener("click", () => {
      const isOpen = el.classList.contains("open");
      // Fecha todos os outros
      document.querySelectorAll(".faq-item.open").forEach((o) => o.classList.remove("open"));
      if (!isOpen) el.classList.add("open");
    });

    lista.appendChild(el);
  });
}

/* ═══════════════════════════════════════════════════════════
   NAVBAR – escurecer ao rolar
═══════════════════════════════════════════════════════════ */
function initNavbar() {
  const nav = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  if (!nav) return;

  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  }, { passive: true });

  // Menu mobile
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("open");
      // Anima hambúrguer → X
      hamburger.classList.toggle("active");
    });

    // Fecha o menu ao clicar em um link
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        hamburger.classList.remove("active");
      });
    });
  }
}

/* ═══════════════════════════════════════════════════════════
   REVEAL ON SCROLL (Intersection Observer)
═══════════════════════════════════════════════════════════ */
function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target); // anima só uma vez
        }
      });
    },
    { threshold: 0.1 }
  );

  // Observa todos os elementos com classe .reveal
  const observarElementos = () => {
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  };

  // Executa após renderizar os cards dinâmicos
  setTimeout(observarElementos, 100);
}

/* ═══════════════════════════════════════════════════════════
   SMOOTH SCROLL – links âncora
═══════════════════════════════════════════════════════════ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) {
        e.preventDefault();
        const offset = 70; // altura do navbar fixo
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  });
}

/* ═══════════════════════════════════════════════════════════
   BOTÃO FLUTUANTE – aparece após scroll
═══════════════════════════════════════════════════════════ */
function initFloatButton() {
  const btn = document.getElementById("whatsappFloat");
  if (!btn) return;

  // Começa escondido e aparece após rolar 300px
  btn.style.opacity = "0";
  btn.style.transform = "scale(0.8)";
  btn.style.transition = "opacity .3s, transform .3s";

  window.addEventListener("scroll", () => {
    const show = window.scrollY > 300;
    btn.style.opacity = show ? "1" : "0";
    btn.style.transform = show ? "scale(1)" : "scale(0.8)";
    btn.style.pointerEvents = show ? "auto" : "none";
  }, { passive: true });
}

/* ═══════════════════════════════════════════════════════════
   GALERIA – seção Quem Somos
═══════════════════════════════════════════════════════════ */
function initAboutGallery() {
  const track = document.getElementById("aboutGalleryTrack");
  const prev = document.getElementById("aboutPrev");
  const next = document.getElementById("aboutNext");

  if (!track || !prev || !next) return;

  const scrollAmount = () => track.clientWidth;

  prev.addEventListener("click", () => {
    track.scrollBy({ left: -scrollAmount(), behavior: "smooth" });
  });

  next.addEventListener("click", () => {
    track.scrollBy({ left: scrollAmount(), behavior: "smooth" });
  });
}

/* ═══════════════════════════════════════════════════════════
   CARROSSEL – fotos do último evento
═══════════════════════════════════════════════════════════ */
function initEventoCarrossel() {
  const track = document.getElementById("eventoTrack");
  const prev = document.getElementById("eventoPrev");
  const next = document.getElementById("eventoNext");
  if (!track || !prev || !next) return;

  // Uma "página" = a largura visível do carrossel + o espaço entre as fotos
  const passo = () => track.clientWidth + (parseFloat(getComputedStyle(track).columnGap) || 0);
  const noFim = () => track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;

  // No fim do carrossel o "próximo" volta ao começo (e o "anterior" vai pro fim)
  next.addEventListener("click", () => {
    if (noFim()) track.scrollTo({ left: 0, behavior: "smooth" });
    else track.scrollBy({ left: passo(), behavior: "smooth" });
  });

  prev.addEventListener("click", () => {
    if (track.scrollLeft <= 4) track.scrollTo({ left: track.scrollWidth, behavior: "smooth" });
    else track.scrollBy({ left: -passo(), behavior: "smooth" });
  });
}

/* ═══════════════════════════════════════════════════════════
   AVALIAÇÕES DO GOOGLE
═══════════════════════════════════════════════════════════ */

// Link para o cliente DEIXAR uma avaliação (abre o formulário do Google)
const GOOGLE_AVALIAR_URL = "https://g.page/r/CT0Lt054F_UWEAE/review";

// Link para VER as avaliações (perfil da Otturismo no Google)
const GOOGLE_PERFIL_URL = "https://g.page/r/CT0Lt054F_UWEAE";

// Opcional: nota e total mostrados no cartão. Deixe "" para não mostrar.
// Ex.: GOOGLE_NOTA = "4,9" e GOOGLE_TOTAL = "87"
const GOOGLE_NOTA = "";
const GOOGLE_TOTAL = "";

// Opcional: avaliações copiadas do Google (só avaliações reais!). Formato:
//   { nome: "Maria Silva", nota: 5, texto: "Viagem incrível!", quando: "há 2 meses" }
// Enquanto a lista estiver vazia, aparece só o cartão com os botões.
const avaliacoesGoogle = [];

function escaparHtml(texto) {
  return String(texto ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function estrelasHtml(nota) {
  const n = Math.max(0, Math.min(5, Math.round(Number(String(nota).replace(",", ".")) || 0)));
  return Array.from({ length: 5 }, (_, i) => `<i class="fas fa-star${i < n ? "" : " off"}" aria-hidden="true"></i>`).join("");
}

function initAvaliacoesGoogle() {
  if (document.getElementById("avaliacoes")) return; // já existe no HTML
  const alvo = document.getElementById("faq") || document.getElementById("contato");
  if (!alvo) return;

  const resumo = GOOGLE_NOTA
    ? `<div class="avaliacoes-resumo" aria-label="Nota ${escaparHtml(GOOGLE_NOTA)} no Google">
         <strong>${escaparHtml(GOOGLE_NOTA)}</strong>
         <span class="avaliacoes-estrelas">${estrelasHtml(GOOGLE_NOTA)}</span>
         ${GOOGLE_TOTAL ? `<span>${escaparHtml(GOOGLE_TOTAL)} avaliações</span>` : ""}
       </div>`
    : "";

  const cartoes = avaliacoesGoogle
    .map(
      (a) => `
      <article class="avaliacao-card">
        ${a.nota ? `<div class="avaliacoes-estrelas">${estrelasHtml(a.nota)}</div>` : ""}
        <p>“${escaparHtml(a.texto)}”</p>
        <footer>
          <strong>${escaparHtml(a.nome)}</strong>
          ${a.quando ? `<span>${escaparHtml(a.quando)}</span>` : ""}
          <i class="fab fa-google" aria-label="Google"></i>
        </footer>
      </article>`
    )
    .join("");

  const secao = document.createElement("section");
  secao.className = "avaliacoes";
  secao.id = "avaliacoes";
  secao.innerHTML = `
    <div class="avaliacoes-inner">
      <div class="section-header">
        <span class="section-tag">✦ Avaliações</span>
        <h2 class="section-title">Já viajou com a <span class="highlight">Otturismo</span>?</h2>
        <p class="section-sub">Veja o que nossos clientes dizem no Google ⭐</p>
      </div>

      <div class="avaliacoes-card">
        <div class="avaliacoes-google"><i class="fab fa-google" aria-hidden="true"></i> Avaliações no Google</div>
        ${resumo}
        <p class="avaliacoes-texto">Sua opinião ajuda outras pessoas a viajarem com a gente. Conte como foi a sua experiência!</p>
        <div class="avaliacoes-botoes">
          <a class="btn-whatsapp-main" href="${GOOGLE_PERFIL_URL}" target="_blank" rel="noopener">
            <i class="fab fa-google"></i> Ver avaliações no Google
          </a>
          <a class="btn-outline-hero" href="${GOOGLE_AVALIAR_URL}" target="_blank" rel="noopener">
            <i class="fas fa-star"></i> Avaliar a Otturismo
          </a>
        </div>
      </div>

      ${cartoes ? `<div class="avaliacoes-lista">${cartoes}</div>` : ""}
    </div>`;

  alvo.parentNode.insertBefore(secao, alvo);
}

/* ═══════════════════════════════════════════════════════════
   INICIALIZAÇÃO
═══════════════════════════════════════════════════════════ */
document.addEventListener("DOMContentLoaded", () => {
  renderizarPacotes();
  renderizarFaq();
  initNavbar();
  initReveal();
  initSmoothScroll();
  initFloatButton();
  initAboutGallery();
  initEventoCarrossel();
  initAvaliacoesGoogle();

  console.log("🏖️ Otturismo – Site carregado com sucesso!");
  console.log(`📱 WhatsApp configurado: +${WHATSAPP_NUMBER}`);
});