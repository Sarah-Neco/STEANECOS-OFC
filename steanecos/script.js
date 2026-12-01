const games = [
  {
    id: 1,
    name: "Horizon: Beyond",
    genre: "Aventura",
    price: 79.90,
    oldPrice: 99.90,
    tag: "DESTAQUE",
    rating: "Muito positiva",
    score: 94,
    dev: "Aurora Interactive",
    mode: "Um jogador",
    short: "Uma jornada épica por paisagens desconhecidas e ruínas ancestrais.",
    description: "Atravesse biomas vibrantes, desvende segredos de civilizações perdidas e domine habilidades elementais em uma aventura de mundo aberto cheia de mistérios.",
    reqMin: "<b>SO:</b> Windows 10<br><b>Processador:</b> Intel Core i3-6100 / AMD Ryzen 3 1200<br><b>Memória:</b> 8 GB de RAM<br><b>Placa de vídeo:</b> NVIDIA GTX 960 (2GB)<br><b>Armazenamento:</b> 25 GB",
    reqRec: "<b>SO:</b> Windows 11<br><b>Processador:</b> Intel Core i5-8400 / AMD Ryzen 5 2600<br><b>Memória:</b> 16 GB de RAM<br><b>Placa de vídeo:</b> NVIDIA RTX 2060 (6GB)<br><b>Armazenamento:</b> 25 GB SSD",
    image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=85",
    thumb: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=500&q=80",
    screens: [
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80"
    ]
  },
  {
    id: 2,
    name: "Emberfall",
    genre: "Ação",
    price: 49.90,
    oldPrice: 69.90,
    tag: "OFERTA",
    rating: "Muito positiva",
    score: 91,
    dev: "Pyre Forge",
    mode: "Um jogador / Co-op",
    short: "Combate frenético e magia sombria em um reino em chamas.",
    description: "Enfrente colossos de cinzas e forje armas lendárias em um RPG de ação intenso com batalhas rápidas e chefes memoráveis.",
    reqMin: "<b>SO:</b> Windows 10<br><b>Processador:</b> Intel Core i5-4460<br><b>Memória:</b> 8 GB de RAM<br><b>Placa de vídeo:</b> NVIDIA GTX 1050 Ti<br><b>Armazenamento:</b> 15 GB",
    reqRec: "<b>SO:</b> Windows 11<br><b>Processador:</b> Intel Core i7-7700<br><b>Memória:</b> 16 GB de RAM<br><b>Placa de vídeo:</b> NVIDIA GTX 1660 Super<br><b>Armazenamento:</b> 15 GB SSD",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=85",
    thumb: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=500&q=80",
    screens: [
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=600&q=80"
    ]
  },
  {
    id: 3,
    name: "Green Valley",
    genre: "Simulação",
    price: 29.90,
    oldPrice: 39.90,
    tag: "POPULAR",
    rating: "Extremamente positiva",
    score: 97,
    dev: "Meadow Works",
    mode: "Um jogador / Multijogador",
    short: "Crie, cultive e transforme seu próprio refúgio no campo.",
    description: "Construa sua fazenda, faça amizade com moradores locais e personalize cada detalhe de um vale acolhedor ao longo das quatro estações.",
    reqMin: "<b>SO:</b> Windows 7 / 10<br><b>Processador:</b> 2 GHz Dual Core<br><b>Memória:</b> 4 GB de RAM<br><b>Placa de vídeo:</b> 256MB de vídeo<br><b>Armazenamento:</b> 5 GB",
    reqRec: "<b>SO:</b> Windows 10 / 11<br><b>Processador:</b> 3 GHz Quad Core<br><b>Memória:</b> 8 GB de RAM<br><b>Placa de vídeo:</b> 1GB de vídeo dedicada<br><b>Armazenamento:</b> 5 GB",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=85",
    thumb: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=500&q=80",
    screens: [
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=600&q=80"
    ]
  },
  {
    id: 4,
    name: "Astral Tactics",
    genre: "Estratégia",
    price: 59.90,
    oldPrice: null,
    tag: "NOVO",
    rating: "Muito positiva",
    score: 89,
    dev: "Nebula Core",
    mode: "PvP Online / Campanha",
    short: "Comande frotas estelares em batalhas táticas por turnos.",
    description: "Planeje cada salto hiperespacial, gerencie recursos planetários e supere adversários em combates espaciais altamente estratégicos.",
    reqMin: "<b>SO:</b> Windows 10<br><b>Processador:</b> Intel Core i3<br><b>Memória:</b> 6 GB de RAM<br><b>Placa de vídeo:</b> Intel HD Graphics 630<br><b>Armazenamento:</b> 10 GB",
    reqRec: "<b>SO:</b> Windows 11<br><b>Processador:</b> Intel Core i5<br><b>Memória:</b> 12 GB de RAM<br><b>Placa de vídeo:</b> NVIDIA GTX 1060<br><b>Armazenamento:</b> 10 GB SSD",
    image: "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?auto=format&fit=crop&w=1200&q=85",
    thumb: "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?auto=format&fit=crop&w=500&q=80",
    screens: [
      "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1464802686167-b939a6910659?auto=format&fit=crop&w=600&q=80"
    ]
  },
  {
    id: 5,
    name: "Neon District 2099",
    genre: "Ação",
    price: 39.90,
    oldPrice: 79.90,
    tag: "OFERTA",
    rating: "Muito positiva",
    score: 92,
    dev: "CyberPulse",
    mode: "Um jogador",
    short: "Infiltre-se em megacorporações em uma metrópole cyberpunk.",
    description: "Use implantes cibernéticos, hackeie sistemas de segurança e explore becos iluminados por neon em uma história cheia de reviravoltas.",
    reqMin: "<b>SO:</b> Windows 10<br><b>Processador:</b> AMD FX-8350 / Intel i5-3570<br><b>Memória:</b> 8 GB de RAM<br><b>Placa de vídeo:</b> Radeon R9 380 / GTX 960<br><b>Armazenamento:</b> 30 GB",
    reqRec: "<b>SO:</b> Windows 11<br><b>Processador:</b> Ryzen 5 3600 / i7-4790<br><b>Memória:</b> 16 GB de RAM<br><b>Placa de vídeo:</b> RTX 2060 / RX 5700 XT<br><b>Armazenamento:</b> 30 GB SSD",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85",
    thumb: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=500&q=80",
    screens: [
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1519607748493-7f7ca9c4e3a8?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80"
    ]
  },
  {
    id: 6,
    name: "Wild Trails",
    genre: "Aventura",
    price: 24.90,
    oldPrice: null,
    tag: "INDIE",
    rating: "Muito positiva",
    score: 90,
    dev: "Pinecone Studio",
    mode: "Um jogador",
    short: "Uma viagem contemplativa por trilhas e montanhas selvagens.",
    description: "Fotografe animais raros, monte acampamentos sob as estrelas e descubra histórias escondidas nas trilhas mais remotas.",
    reqMin: "<b>SO:</b> Windows 10<br><b>Processador:</b> Intel Core i3<br><b>Memória:</b> 6 GB de RAM<br><b>Placa de vídeo:</b> NVIDIA GTX 750<br><b>Armazenamento:</b> 8 GB",
    reqRec: "<b>SO:</b> Windows 11<br><b>Processador:</b> Intel Core i5<br><b>Memória:</b> 8 GB de RAM<br><b>Placa de vídeo:</b> NVIDIA GTX 1060<br><b>Armazenamento:</b> 8 GB SSD",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85",
    thumb: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=500&q=80",
    screens: [
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=600&q=80"
    ]
  },
  {
    id: 7,
    name: "Chronicles of Eldoria",
    genre: "RPG",
    price: 119.90,
    oldPrice: 149.90,
    tag: "DESTAQUE",
    rating: "Extremamente positiva",
    score: 96,
    dev: "Mythic Realm",
    mode: "Um jogador",
    short: "Um RPG clássico de fantasia com escolhas que moldam o mundo.",
    description: "Monte seu grupo de heróis, personalize classes e feitiços e decida o destino de reinos inteiros em mais de 80 horas de campanha.",
    reqMin: "<b>SO:</b> Windows 10<br><b>Processador:</b> Intel i5-6600K / AMD Ryzen 5 1600<br><b>Memória:</b> 12 GB de RAM<br><b>Placa de vídeo:</b> NVIDIA GTX 1060 6GB<br><b>Armazenamento:</b> 50 GB",
    reqRec: "<b>SO:</b> Windows 11<br><b>Processador:</b> Intel i7-8700K / AMD Ryzen 5 3600X<br><b>Memória:</b> 16 GB de RAM<br><b>Placa de vídeo:</b> NVIDIA RTX 2070 8GB<br><b>Armazenamento:</b> 50 GB SSD",
    image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85",
    thumb: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=500&q=80",
    screens: [
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=600&q=80"
    ]
  },
  {
    id: 8,
    name: "Whispering Manor",
    genre: "Terror",
    price: 34.90,
    oldPrice: 49.90,
    tag: "OFERTA",
    rating: "Muito positiva",
    score: 88,
    dev: "Nightshade Games",
    mode: "Um jogador",
    short: "Sobreviva à noite em uma mansão vitoriana amaldiçoada.",
    description: "Com apenas uma lanterna e pistas fragmentadas, resolva enigmas sombrios enquanto algo observa cada passo seu nos corredores.",
    reqMin: "<b>SO:</b> Windows 10<br><b>Processador:</b> Intel Core i5<br><b>Memória:</b> 8 GB de RAM<br><b>Placa de vídeo:</b> NVIDIA GTX 970<br><b>Armazenamento:</b> 12 GB",
    reqRec: "<b>SO:</b> Windows 11<br><b>Processador:</b> Intel Core i7<br><b>Memória:</b> 16 GB de RAM<br><b>Placa de vídeo:</b> NVIDIA RTX 2060<br><b>Armazenamento:</b> 12 GB SSD",
    image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=85",
    thumb: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=500&q=80",
    screens: [
      "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=80"
    ]
  },
  {
    id: 9,
    name: "Apex Drift Online",
    genre: "Corrida",
    price: 0,
    oldPrice: null,
    tag: "GRÁTIS",
    rating: "Muito positiva",
    score: 87,
    dev: "TurboLine",
    mode: "Multijogador Online",
    short: "Corridas arcade em alta velocidade com tuning completo.",
    description: "Desafie jogadores do mundo todo em circuitos noturnos, personalize seu carro e suba no ranking competitivo gratuitamente.",
    reqMin: "<b>SO:</b> Windows 10<br><b>Processador:</b> Intel Core i3<br><b>Memória:</b> 8 GB de RAM<br><b>Placa de vídeo:</b> NVIDIA GTX 960<br><b>Armazenamento:</b> 18 GB",
    reqRec: "<b>SO:</b> Windows 11<br><b>Processador:</b> Intel Core i5<br><b>Memória:</b> 16 GB de RAM<br><b>Placa de vídeo:</b> NVIDIA RTX 2060<br><b>Armazenamento:</b> 18 GB SSD",
    image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=85",
    thumb: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=500&q=80",
    screens: [
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=600&q=80"
    ]
  },
  {
    id: 10,
    name: "Starlight Odyssey",
    genre: "RPG",
    price: 89.90,
    oldPrice: 119.90,
    tag: "DESTAQUE",
    rating: "Muito positiva",
    score: 93,
    dev: "Celeste Harbor",
    mode: "Um jogador",
    short: "Navegue entre constelações e restaure faróis esquecidos.",
    description: "Viaje por ilhas flutuantes no céu estrelado, colete fragmentos de luz e ajude habitantes a reconstruírem seu lar.",
    reqMin: "<b>SO:</b> Windows 10<br><b>Processador:</b> Intel Core i5-4590<br><b>Memória:</b> 8 GB de RAM<br><b>Placa de vídeo:</b> NVIDIA GTX 960<br><b>Armazenamento:</b> 14 GB",
    reqRec: "<b>SO:</b> Windows 11<br><b>Processador:</b> Intel Core i5-8600<br><b>Memória:</b> 16 GB de RAM<br><b>Placa de vídeo:</b> NVIDIA RTX 2060<br><b>Armazenamento:</b> 14 GB SSD",
    image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1200&q=85",
    thumb: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=500&q=80",
    screens: [
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?auto=format&fit=crop&w=600&q=80"
    ]
  },
  {
    id: 11,
    name: "Teacup & Clover",
    genre: "Simulação",
    price: 19.90,
    oldPrice: 29.90,
    tag: "INDIE",
    rating: "Extremamente positiva",
    score: 96,
    dev: "Bramble Co.",
    mode: "Um jogador",
    short: "Administre uma casinha de chá tranquila no meio da floresta.",
    description: "Prepare infusões especiais, cuide do jardim de ervas e ouça histórias acolhedoras dos visitantes que passam pela trilha.",
    reqMin: "<b>SO:</b> Windows 10<br><b>Processador:</b> Intel Core i3<br><b>Memória:</b> 4 GB de RAM<br><b>Placa de vídeo:</b> Gráficos integrados<br><b>Armazenamento:</b> 3 GB",
    reqRec: "<b>SO:</b> Windows 11<br><b>Processador:</b> Intel Core i5<br><b>Memória:</b> 8 GB de RAM<br><b>Placa de vídeo:</b> NVIDIA GTX 750 Ti<br><b>Armazenamento:</b> 3 GB SSD",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=85",
    thumb: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=500&q=80",
    screens: [
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=600&q=80"
    ]
  },
  {
    id: 12,
    name: "Clockwork Citadel",
    genre: "Estratégia",
    price: 0,
    oldPrice: null,
    tag: "GRÁTIS",
    rating: "Muito positiva",
    score: 86,
    dev: "Brass & Gear",
    mode: "Um jogador / Cooperativo",
    short: "Defenda uma fortaleza de engrenagens contra ondas de autômatos.",
    description: "Posicione torres mecânicas, combine reações de vapor e engrenagens e proteja o núcleo da cidadela com inteligência.",
    reqMin: "<b>SO:</b> Windows 10<br><b>Processador:</b> Intel Core i3<br><b>Memória:</b> 6 GB de RAM<br><b>Placa de vídeo:</b> NVIDIA GTX 660<br><b>Armazenamento:</b> 7 GB",
    reqRec: "<b>SO:</b> Windows 11<br><b>Processador:</b> Intel Core i5<br><b>Memória:</b> 8 GB de RAM<br><b>Placa de vídeo:</b> NVIDIA GTX 1050 Ti<br><b>Armazenamento:</b> 7 GB SSD",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",
    thumb: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=500&q=80",
    screens: [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=600&q=80"
    ]
  }
];

const state = {
  currentPage: "home",
  history: [],
  selectedGameId: games[0].id,
  heroIndex: 0,
  cart: [],
  wishlist: [],
  library: [3], // Começa com 1 jogo na biblioteca para não parecer vazia logo de cara
  recentIds: [3],
  libraryFilter: "all",
  librarySearch: "",
  filters: {
    search: "",
    genre: "",
    price: "all",
    sort: "featured",
    tag: ""
  },
  settings: {
    recommendations: true,
    ratings: true,
    compact: false,
    motion: false
  }
};

let toastTimer = null;

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function formatBRL(val) {
  if (val === 0) return "Gratuito";
  return val.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function getGame(id) {
  return games.find((g) => g.id === Number(id)) || games[0];
}

function showToast(message, actionLabel = null, onAction = null) {
  const toast = $("#toast");
  const msgEl = $("#toastMessage");
  const actionBtn = $("#toastActionBtn");

  if (!toast || !msgEl) return;
  msgEl.textContent = message;

  if (actionBtn) {
    if (actionLabel && typeof onAction === "function") {
      actionBtn.textContent = actionLabel;
      actionBtn.classList.remove("hidden");
      actionBtn.onclick = () => {
        toast.classList.remove("show");
        onAction();
      };
    } else {
      actionBtn.classList.add("hidden");
      actionBtn.onclick = null;
    }
  }

  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3400);
}

function navigateTo(page, { pushHistory = true, gameId = null } = {}) {
  if (gameId !== null) {
    state.selectedGameId = Number(gameId);
  }

  if (pushHistory && state.currentPage && state.currentPage !== page) {
    state.history.push(state.currentPage);
  }

  state.currentPage = page;

  $$(".page").forEach((sec) => {
    sec.classList.toggle("active", sec.id === page);
  });

  $$(".nav-item[data-page], .top-link[data-page]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.page === page);
  });

  const backBtn = $("#globalBackBtn");
  if (backBtn) {
    backBtn.disabled = state.history.length === 0;
  }

  if (page === "explore") renderExplore();
  if (page === "cart") renderCart();
  if (page === "library") renderLibrary();
  if (page === "wishlist") renderWishlist();
  if (page === "details") renderDetails(state.selectedGameId);

  window.scrollTo({ top: 0, behavior: state.settings.motion ? "auto" : "smooth" });
}

function goBack() {
  if (!state.history.length) return;
  const prev = state.history.pop();
  navigateTo(prev, { pushHistory: false });
}

function toggleWishlist(id) {
  const game = getGame(id);
  const idx = state.wishlist.indexOf(game.id);
  if (idx > -1) {
    state.wishlist.splice(idx, 1);
    showToast(`Removido da lista de desejos: ${game.name}`);
  } else {
    state.wishlist.push(game.id);
    showToast(`Adicionado à lista de desejos: ${game.name}`, "Ver lista", () => navigateTo("wishlist"));
  }
  updateBadges();
  renderAllViews();
}

function addToCart(id) {
  const game = getGame(id);

  if (state.library.includes(game.id)) {
    showToast(`${game.name} já está na sua biblioteca!`, "Abrir biblioteca", () => navigateTo("library"));
    return;
  }

  if (game.price === 0) {
    if (!state.library.includes(game.id)) {
      state.library.push(game.id);
      state.recentIds = [game.id, ...state.recentIds.filter((x) => x !== game.id)];
    }
    showToast(`${game.name} adicionado à sua biblioteca!`, "Ver na biblioteca", () => navigateTo("library"));
    updateBadges();
    renderAllViews();
    return;
  }

  if (!state.cart.includes(game.id)) {
    state.cart.push(game.id);
    showToast(`${game.name} foi para o carrinho!`, "Ver carrinho", () => navigateTo("cart"));
  } else {
    showToast(`${game.name} já está no carrinho.`, "Ver carrinho", () => navigateTo("cart"));
  }

  updateBadges();
  renderAllViews();
}

function removeFromCart(id) {
  const game = getGame(id);
  state.cart = state.cart.filter((item) => item !== game.id);
  showToast(`Removido do carrinho: ${game.name}`);
  updateBadges();
  renderCart();
  if (state.currentPage === "details") renderDetails(state.selectedGameId);
}

function checkoutCart() {
  if (!state.cart.length) return;

  state.cart.forEach((id) => {
    if (!state.library.includes(id)) {
      state.library.push(id);
    }
    state.recentIds = [id, ...state.recentIds.filter((x) => x !== id)];
  });

  const qtd = state.cart.length;
  state.cart = [];
  updateBadges();
  renderAllViews();
  showToast(
    `Compra concluída! ${qtd === 1 ? "1 jogo foi" : `${qtd} jogos foram`} para a biblioteca.`,
    "Ir para biblioteca",
    () => navigateTo("library")
  );
}

function updateBadges() {
  const libCount = state.library.length;
  const wishCount = state.wishlist.length;
  const cartCount = state.cart.length;

  if ($("#sideLibCount")) $("#sideLibCount").textContent = libCount;
  if ($("#sideWishCount")) $("#sideWishCount").textContent = wishCount;
  if ($("#sideCartCount")) $("#sideCartCount").textContent = cartCount;
  if ($("#topWishBadge")) $("#topWishBadge").textContent = wishCount;
  if ($("#topCartBadge")) $("#topCartBadge").textContent = cartCount;
  if ($("#homeGamesCount")) $("#homeGamesCount").textContent = games.length;
}

function createGameCard(game) {
  const inWish = state.wishlist.includes(game.id);
  const inLib = state.library.includes(game.id);
  const inCart = state.cart.includes(game.id);

  const discountBadge = game.oldPrice && game.oldPrice > game.price
    ? `<span class="discount-tag">-${Math.round((1 - game.price / game.oldPrice) * 100)}%</span>`
    : "";

  const ratingHtml = state.settings.ratings
    ? `<div class="card-rating">★ ${game.score}% <span>${game.rating}</span></div>`
    : "";

  const actionLabel = inLib
    ? "Na biblioteca"
    : game.price === 0
      ? "Pegar grátis"
      : inCart
        ? "No carrinho"
        : "+ Carrinho";

  const card = document.createElement("article");
  card.className = "game-card";
  card.innerHTML = `
    <div class="card-media" data-open-game="${game.id}">
      <img src="${game.thumb}" alt="${game.name}" loading="lazy">
      <span class="card-tag">${game.tag}</span>
      <button type="button" class="wish-heart ${inWish ? "active" : ""}" data-wish-id="${game.id}" title="Lista de desejos" aria-label="Favoritar ${game.name}">
        ${inWish ? "💖" : "🤍"}
      </button>
    </div>
    <div class="card-body">
      <div class="card-top-meta">
        <span class="card-genre">${game.genre}</span>
        ${discountBadge}
      </div>
      <h3 class="card-title" data-open-game="${game.id}">${game.name}</h3>
      <p class="card-short">${game.short}</p>
      ${ratingHtml}
      <div class="card-footer">
        <div class="card-price-wrap">
          ${game.oldPrice ? `<small class="old-price">${formatBRL(game.oldPrice)}</small>` : ""}
          <strong class="card-price">${formatBRL(game.price)}</strong>
        </div>
        <button type="button" class="card-action-btn ${inLib ? "owned" : inCart ? "in-cart" : ""}" data-cart-id="${game.id}">
          ${actionLabel}
        </button>
      </div>
    </div>
  `;

  card.querySelectorAll("[data-open-game]").forEach((el) => {
    el.addEventListener("click", () => navigateTo("details", { gameId: game.id }));
  });

  card.querySelector("[data-wish-id]")?.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleWishlist(game.id);
  });

  card.querySelector("[data-cart-id]")?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (inLib) {
      navigateTo("library");
    } else if (inCart) {
      navigateTo("cart");
    } else {
      addToCart(game.id);
    }
  });

  return card;
}

function renderHero() {
  const featuredList = games.slice(0, 5);
  const game = featuredList[state.heroIndex % featuredList.length];
  const heroEl = $("#heroFeature");

  if (heroEl) {
    heroEl.style.backgroundImage = `url("${game.image}")`;
  }
  if ($("#heroTag")) $("#heroTag").textContent = game.tag;
  if ($("#heroGenre")) $("#heroGenre").textContent = game.genre;
  if ($("#heroTitle")) $("#heroTitle").textContent = game.name;
  if ($("#heroDesc")) $("#heroDesc").textContent = game.short;
  if ($("#heroRating")) $("#heroRating").textContent = `★ ${game.score}% ${game.rating}`;
  if ($("#heroPrice")) $("#heroPrice").textContent = formatBRL(game.price);

  const dotsContainer = $("#heroDots");
  if (dotsContainer) {
    dotsContainer.innerHTML = "";
    featuredList.forEach((item, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `hero-dot ${idx === state.heroIndex ? "active" : ""}`;
      dot.setAttribute("aria-label", `Destaque ${idx + 1}: ${item.name}`);
      dot.addEventListener("click", () => {
        state.heroIndex = idx;
        renderHero();
      });
      dotsContainer.appendChild(dot);
    });
  }
}

function renderHome() {
  renderHero();

  const recList = $("#recommendedList");
  if (recList) {
    recList.innerHTML = "";
    [games[9], games[7], games[8], games[10]].filter(Boolean).forEach((g) => {
      const row = document.createElement("button");
      row.type = "button";
      row.className = "recommended-item";
      row.innerHTML = `
        <img src="${g.thumb}" alt="${g.name}">
        <div class="rec-info">
          <b>${g.name}</b>
          <small>${g.genre} • ★ ${g.score}%</small>
        </div>
        <span class="rec-price">${formatBRL(g.price)}</span>
      `;
      row.addEventListener("click", () => navigateTo("details", { gameId: g.id }));
      recList.appendChild(row);
    });
  }

  const featuredGrid = $("#featuredGrid");
  if (featuredGrid) {
    featuredGrid.innerHTML = "";
    games.slice(0, 4).forEach((g) => featuredGrid.appendChild(createGameCard(g)));
  }

  const offersGrid = $("#offersGrid");
  if (offersGrid) {
    offersGrid.innerHTML = "";
    games
      .filter((g) => g.tag === "OFERTA" || (g.oldPrice && g.oldPrice > g.price))
      .slice(0, 4)
      .forEach((g) => offersGrid.appendChild(createGameCard(g)));
  }
}

function getFilteredGames() {
  const { search, genre, price, sort, tag } = state.filters;
  const term = search.trim().toLowerCase();

  let list = games.filter((g) => {
    const matchSearch =
      !term ||
      g.name.toLowerCase().includes(term) ||
      g.genre.toLowerCase().includes(term) ||
      g.short.toLowerCase().includes(term) ||
      g.dev.toLowerCase().includes(term);

    const matchGenre = !genre || g.genre === genre;
    const matchTag = !tag || g.tag === tag;

    let matchPrice = true;
    if (price === "free") matchPrice = g.price === 0;
    else if (price === "under30") matchPrice = g.price > 0 && g.price <= 30;
    else if (price === "under60") matchPrice = g.price > 0 && g.price <= 60;
    else if (price === "offers") matchPrice = Boolean(g.oldPrice && g.oldPrice > g.price) || g.tag === "OFERTA";

    return matchSearch && matchGenre && matchTag && matchPrice;
  });

  if (sort === "rating") list.sort((a, b) => b.score - a.score);
  else if (sort === "price-low") list.sort((a, b) => a.price - b.price);
  else if (sort === "price-high") list.sort((a, b) => b.price - a.price);
  else if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  else list.sort((a, b) => b.score - a.score);

  return list;
}

function renderActiveFilters() {
  const bar = $("#activeFilters");
  if (!bar) return;

  const chips = [];
  if (state.filters.search) chips.push(`Busca: "${state.filters.search}"`);
  if (state.filters.genre) chips.push(`Gênero: ${state.filters.genre}`);
  if (state.filters.tag) chips.push(`Tag: ${state.filters.tag}`);
  if (state.filters.price !== "all") chips.push(`Preço: ${$("#priceFilter")?.selectedOptions[0]?.textContent || state.filters.price}`);

  bar.innerHTML = chips.map((c) => `<span class="active-chip">${c}</span>`).join("");
}

function renderExplore() {
  if ($("#searchInput")) $("#searchInput").value = state.filters.search;
  if ($("#genreFilter")) $("#genreFilter").value = state.filters.genre;
  if ($("#priceFilter")) $("#priceFilter").value = state.filters.price;
  if ($("#sortFilter")) $("#sortFilter").value = state.filters.sort;

  $$("#tagFilterGroup .tag-pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tagFilter === state.filters.tag);
  });

  renderActiveFilters();

  const list = getFilteredGames();
  const grid = $("#exploreGrid");
  const countEl = $("#resultCount");

  if (countEl) {
    countEl.textContent = `${list.length} ${list.length === 1 ? "jogo encontrado" : "jogos encontrados"}`;
  }

  if (!grid) return;
  grid.innerHTML = "";

  if (!list.length) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <span>🔍</span>
        <h3>Nenhum joguinho encontrado</h3>
        <p>Tente mudar os filtros ou limpar a busca para ver mais opções.</p>
        <button type="button" class="primary-button" id="emptyResetBtn">Limpar filtros</button>
      </div>
    `;
    $("#emptyResetBtn")?.addEventListener("click", resetFilters);
    return;
  }

  list.forEach((g) => grid.appendChild(createGameCard(g)));
}

function resetFilters() {
  state.filters = { search: "", genre: "", price: "all", sort: "featured", tag: "" };
  if ($("#globalSearch")) $("#globalSearch").value = "";
  renderExplore();
}

function renderCart() {
  const layout = $("#cartLayout");
  const emptyEl = $("#cartEmpty");
  const listEl = $("#cartItemsList");
  const countEl = $("#cartHeaderCount");

  const items = state.cart.map((id) => getGame(id));
  if (countEl) {
    countEl.textContent = `${items.length} ${items.length === 1 ? "item" : "itens"}`;
  }

  if (!items.length) {
    layout?.classList.add("hidden");
    emptyEl?.classList.remove("hidden");
    return;
  }

  layout?.classList.remove("hidden");
  emptyEl?.classList.add("hidden");

  if (listEl) {
    listEl.innerHTML = "";
    items.forEach((game) => {
      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        <img src="${game.thumb}" alt="${game.name}" data-open-game="${game.id}">
        <div class="cart-item-info">
          <h4 data-open-game="${game.id}">${game.name}</h4>
          <small>${game.genre} • ${game.dev}</small>
        </div>
        <div class="cart-item-price">
          ${game.oldPrice ? `<small class="old-price">${formatBRL(game.oldPrice)}</small>` : ""}
          <strong>${formatBRL(game.price)}</strong>
        </div>
        <button type="button" class="remove-cart-btn" aria-label="Remover ${game.name}">✕</button>
      `;
      row.querySelectorAll("[data-open-game]").forEach((el) => {
        el.addEventListener("click", () => navigateTo("details", { gameId: game.id }));
      });
      row.querySelector(".remove-cart-btn")?.addEventListener("click", () => removeFromCart(game.id));
      listEl.appendChild(row);
    });
  }

  const subtotal = items.reduce((acc, g) => acc + (g.oldPrice && g.oldPrice > g.price ? g.oldPrice : g.price), 0);
  const total = items.reduce((acc, g) => acc + g.price, 0);
  const discount = Math.max(0, subtotal - total);

  if ($("#cartSubtotal")) $("#cartSubtotal").textContent = formatBRL(subtotal);
  if ($("#cartDiscount")) $("#cartDiscount").textContent = `- ${formatBRL(discount)}`;
  if ($("#cartTotal")) $("#cartTotal").textContent = formatBRL(total);
}

function renderLibrary() {
  const container = $("#libraryContent");
  const countEl = $("#libraryCount");
  const term = state.librarySearch.trim().toLowerCase();

  let owned = state.library.map((id) => getGame(id));
  if (state.libraryFilter === "recent") {
    owned = owned.filter((g) => state.recentIds.includes(g.id));
  } else if (state.libraryFilter === "favorites") {
    owned = owned.filter((g) => state.wishlist.includes(g.id));
  }

  if (term) {
    owned = owned.filter(
      (g) => g.name.toLowerCase().includes(term) || g.genre.toLowerCase().includes(term)
    );
  }

  if (countEl) {
    countEl.textContent = `${state.library.length} ${state.library.length === 1 ? "jogo" : "jogos"}`;
  }

  if (!container) return;
  container.innerHTML = "";

  if (!owned.length) {
    container.innerHTML = `
      <div class="empty-state">
        <span>📚</span>
        <h3>Nenhum jogo encontrado aqui</h3>
        <p>Adicione jogos da loja ou ajuste o filtro atual da biblioteca.</p>
        <button type="button" class="primary-button" data-go-explore="true">Explorar jogos</button>
      </div>
    `;
    container.querySelector("[data-go-explore]")?.addEventListener("click", () => navigateTo("explore"));
    return;
  }

  const grid = document.createElement("div");
  grid.className = "game-grid";
  owned.forEach((g) => grid.appendChild(createGameCard(g)));
  container.appendChild(grid);
}

function renderWishlist() {
  const grid = $("#wishlistGrid");
  const emptyEl = $("#wishlistEmpty");
  const countEl = $("#wishlistCount");

  const items = state.wishlist.map((id) => getGame(id));
  if (countEl) {
    countEl.textContent = `${items.length} ${items.length === 1 ? "jogo" : "jogos"}`;
  }

  if (!grid) return;
  grid.innerHTML = "";

  if (!items.length) {
    emptyEl?.classList.remove("hidden");
    return;
  }

  emptyEl?.classList.add("hidden");
  items.forEach((g) => grid.appendChild(createGameCard(g)));
}

function renderDetails(id) {
  const game = getGame(id);
  const inLib = state.library.includes(game.id);
  const inCart = state.cart.includes(game.id);
  const inWish = state.wishlist.includes(game.id);

  if ($("#breadcrumbTitle")) $("#breadcrumbTitle").textContent = game.name;
  if ($("#detailTitle")) $("#detailTitle").textContent = game.name;
  if ($("#detailCoverTitle")) $("#detailCoverTitle").textContent = game.name;
  if ($("#detailDescription")) $("#detailDescription").textContent = game.description;
  if ($("#detailShort")) $("#detailShort").textContent = game.short;
  if ($("#detailRating")) $("#detailRating").textContent = `★ ${game.score}% ${game.rating}`;
  if ($("#detailGenre")) $("#detailGenre").textContent = game.genre;
  if ($("#detailDev")) $("#detailDev").textContent = game.dev;
  if ($("#detailMode")) $("#detailMode").textContent = game.mode;
  if ($("#reqMin")) $("#reqMin").innerHTML = game.reqMin;
  if ($("#reqRec")) $("#reqRec").innerHTML = game.reqRec;

  const coverEl = $("#detailCover");
  const artEl = $("#purchaseArt");
  if (coverEl) coverEl.style.backgroundImage = `url("${game.image}")`;
  if (artEl) artEl.style.backgroundImage = `url("${game.thumb}")`;

  if ($("#detailTags")) {
    $("#detailTags").innerHTML = `
      <span class="pill">${game.tag}</span>
      <span class="pill">${game.genre}</span>
      <span class="pill">${game.mode}</span>
    `;
  }

  if ($("#detailPriceBox")) {
    $("#detailPriceBox").innerHTML = `
      ${game.oldPrice ? `<small class="old-price">${formatBRL(game.oldPrice)}</small>` : ""}
      <strong>${formatBRL(game.price)}</strong>
    `;
  }

  const primaryBtn = $("#primaryActionBtn");
  if (primaryBtn) {
    if (inLib) {
      primaryBtn.textContent = "✓ Já está na biblioteca";
      primaryBtn.onclick = () => navigateTo("library");
    } else if (inCart) {
      primaryBtn.textContent = "🛒 Ver no carrinho";
      primaryBtn.onclick = () => navigateTo("cart");
    } else if (game.price === 0) {
      primaryBtn.textContent = "🎁 Adicionar à biblioteca (Grátis)";
      primaryBtn.onclick = () => addToCart(game.id);
    } else {
      primaryBtn.textContent = "🛒 Adicionar ao carrinho";
      primaryBtn.onclick = () => addToCart(game.id);
    }
  }

  const favBtn = $("#favoriteButton");
  if (favBtn) {
    favBtn.textContent = inWish ? "💖 Na lista de desejos" : "🤍 Adicionar à lista de desejos";
    favBtn.onclick = () => toggleWishlist(game.id);
  }

  const screensEl = $("#screenshotsRow");
  if (screensEl) {
    screensEl.innerHTML = "";
    (game.screens || []).forEach((src, index) => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = `Captura ${index + 1} de ${game.name}`;
      img.className = "screenshot-thumb";
      img.addEventListener("click", () => {
        if (coverEl) coverEl.style.backgroundImage = `url("${src}")`;
      });
      screensEl.appendChild(img);
    });
  }
}

function applySettings() {
  document.body.classList.toggle("compact-mode", Boolean(state.settings.compact));
  document.body.classList.toggle("reduce-motion", Boolean(state.settings.motion));

  const featuredLayout = $(".featured-layout");
  if (featuredLayout) {
    featuredLayout.classList.toggle("hidden", !state.settings.recommendations);
  }

  renderAllViews();
}

function renderAllViews() {
  renderHome();
  if (state.currentPage === "explore") renderExplore();
  if (state.currentPage === "cart") renderCart();
  if (state.currentPage === "library") renderLibrary();
  if (state.currentPage === "wishlist") renderWishlist();
  if (state.currentPage === "details") renderDetails(state.selectedGameId);
}

function bindEvents() {
  $$("[data-page]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if (btn.tagName === "A") e.preventDefault();
      navigateTo(btn.dataset.page);
    });
  });

  $("#globalBackBtn")?.addEventListener("click", goBack);
  $("#detailBackBtn")?.addEventListener("click", goBack);

  $$("[data-quick-cat], [data-category]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.quickCat || btn.dataset.category || "";
      state.filters.genre = cat;
      navigateTo("explore");
    });
  });

  $("#heroPrev")?.addEventListener("click", () => {
    state.heroIndex = (state.heroIndex - 1 + 5) % 5;
    renderHero();
  });

  $("#heroNext")?.addEventListener("click", () => {
    state.heroIndex = (state.heroIndex + 1) % 5;
    renderHero();
  });

  $("#heroOpenBtn")?.addEventListener("click", () => {
    const g = games.slice(0, 5)[state.heroIndex % 5];
    navigateTo("details", { gameId: g.id });
  });

  $("#heroCartBtn")?.addEventListener("click", () => {
    const g = games.slice(0, 5)[state.heroIndex % 5];
    addToCart(g.id);
  });

  $("#globalSearch")?.addEventListener("input", (e) => {
    state.filters.search = e.target.value;
    if (state.currentPage !== "explore") {
      navigateTo("explore");
    } else {
      renderExplore();
    }
  });

  $("#searchInput")?.addEventListener("input", (e) => {
    state.filters.search = e.target.value;
    if ($("#globalSearch")) $("#globalSearch").value = e.target.value;
    renderExplore();
  });

  $("#genreFilter")?.addEventListener("change", (e) => {
    state.filters.genre = e.target.value;
    renderExplore();
  });

  $("#priceFilter")?.addEventListener("change", (e) => {
    state.filters.price = e.target.value;
    renderExplore();
  });

  $("#sortFilter")?.addEventListener("change", (e) => {
    state.filters.sort = e.target.value;
    renderExplore();
  });

  $$("#tagFilterGroup .tag-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filters.tag = btn.dataset.tagFilter || "";
      renderExplore();
    });
  });

  $("#clearFiltersBtn")?.addEventListener("click", resetFilters);
  $("#checkoutBtn")?.addEventListener("click", checkoutCart);

  $$(".library-tabs button").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".library-tabs button").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.libraryFilter = btn.dataset.libraryFilter || "all";
      renderLibrary();
    });
  });

  $("#librarySearch")?.addEventListener("input", (e) => {
    state.librarySearch = e.target.value;
    renderLibrary();
  });

  $$("#settings .toggle[data-setting]").forEach((input) => {
    const key = input.dataset.setting;
    if (key in state.settings) {
      input.checked = state.settings[key];
    }
    input.addEventListener("change", () => {
      state.settings[key] = input.checked;
      applySettings();
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  bindEvents();
  updateBadges();
  renderAllViews();
});