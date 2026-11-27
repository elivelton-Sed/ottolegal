/* ==========================================================================
   1. ANIMAÇÃO CLÁSSICA DO TÍTULO DA ABA (Preservada do projeto original)
   ========================================================================== */
function tb8_makeArray(n) {
    this.length = n;
    return this.length;
}
var tb8_messages = new tb8_makeArray(2);
tb8_messages[0] = "  くコ:彡  ";
tb8_messages[1] = "O t t o";
var tb8_rptType = "infinite";
var tb8_rptNbr = 5;
var tb8_speed = 110;
var tb8_delay = 2000;
var tb8_counter = 1;
var tb8_currMsg = 0;
var tb8_tekst = "";
var tb8_i = 0;
var tb8_TID = null;

function tb8_pisi() {
    tb8_tekst = tb8_tekst + tb8_messages[tb8_currMsg].substring(tb8_i, tb8_i + 1);
    document.title = tb8_tekst;
    var tb8_sp = tb8_speed;
    tb8_i++;
    if (tb8_i === tb8_messages[tb8_currMsg].length) {
        tb8_currMsg++;
        tb8_i = 0;
        tb8_tekst = "";
        tb8_sp = tb8_delay;
    }
    if (tb8_currMsg === tb8_messages.length) {
        if (tb8_rptType === "finite" && tb8_counter === tb8_rptNbr) {
            clearTimeout(tb8_TID);
            return;
        }
        tb8_counter++;
        tb8_currMsg = 0;
    }
    tb8_TID = setTimeout(tb8_pisi, tb8_sp);
}
tb8_pisi();

/* ==========================================================================
   2. TRADUÇÃO DE GÊNEROS E INTEGRAÇÃO COM A API RAWG + FALLBACK SEGURO
   ========================================================================== */
const MAPA_GENEROS_PT = {
    "Action": "Ação",
    "Adventure": "Aventura",
    "RPG": "RPG",
    "Shooter": "Tiro",
    "Puzzle": "Puzzle",
    "Indie": "Indie",
    "Platformer": "Plataforma",
    "Racing": "Corrida",
    "Sports": "Esporte",
    "Simulation": "Simulação",
    "Strategy": "Estratégia",
    "Casual": "Casual",
    "Arcade": "Arcade",
    "Massively Multiplayer": "Multiplayer",
    "Fighting": "Luta",
    "Family": "Família"
};

let estadoCatalogo = {
    jogos: [],
    fonteApi: false,
    buscaTexto: "",
    filtroClassificacao: "todos",
    filtroGenero: "todos"
};

function obterChaveApi() {
    if (window.OTTO_CONFIG && typeof window.OTTO_CONFIG.RAWG_API_KEY === "string") {
        const chave = window.OTTO_CONFIG.RAWG_API_KEY.trim();
        if (chave && chave !== "SUA_CHAVE_AQUI" && chave.length > 8) {
            return chave;
        }
    }
    return "";
}

/**
 * Converte um objeto retornado pela API RAWG em nosso formato padronizado em PT-BR,
 * combinando dados ao vivo da API com as explicações de Classificação Indicativa.
 */
function normalizarJogoRawg(rawgItem) {
    const slug = rawgItem.slug || "";
    const curado = (window.CATALOGO_PTBR && window.CATALOGO_PTBR[slug]) || null;

    const generosApi = (rawgItem.genres || []).map(g => MAPA_GENEROS_PT[g.name] || g.name);
    const generosFinais = generosApi.length > 0
        ? generosApi.slice(0, 3)
        : (curado ? curado.generos : ["Aventura"]);

    const esrbSlug = rawgItem.esrb_rating ? rawgItem.esrb_rating.slug : "";
    const codigoClassInd = curado
        ? curado.classificacao
        : window.converterEsrbParaClassInd(esrbSlug, generosApi);

    const infoClassInd = window.CLASSIND_INFO[codigoClassInd] || window.CLASSIND_INFO["12"];
    const anoLancamento = rawgItem.released ? rawgItem.released.substring(0, 4) : (curado ? curado.ano : "----");
    const notaCalculada = rawgItem.metacritic
        ? (rawgItem.metacritic / 10).toFixed(1)
        : (rawgItem.rating ? (rawgItem.rating * 2).toFixed(1) : (curado ? curado.nota : "8.5"));

    const imagemHorizontal = rawgItem.background_image || (curado ? curado.imagem : "img/morganaplaceholder.png");
    const posterVertical = (curado && curado.poster) ? curado.poster : imagemHorizontal;

    const sinopsePadraoApi = `${rawgItem.name} é um dos jogos mais populares de ${generosFinais.join(" e ")}, lançado em ${anoLancamento} e amplamente aclamado pela comunidade mundial de jogadores.`;

    return {
        id: rawgItem.id,
        slug: slug,
        nome: curado ? curado.nome : rawgItem.name,
        ano: anoLancamento,
        nota: notaCalculada,
        generos: generosFinais,
        classificacao: codigoClassInd,
        imagem: imagemHorizontal,
        poster: posterVertical,
        sinopse: curado ? curado.sinopse : sinopsePadraoApi,
        explicacaoClassificacao: curado
            ? curado.explicacaoClassificacao
            : `${infoClassInd.rotulo}. Classificação definida com base nos gêneros (${generosFinais.join(", ")}) e nos critérios equivalentes de faixa etária para violência, temas e interações online.`
    };
}

function obterListaCatalogoLocal() {
    const vistos = new Set();
    const lista = [];
    Object.values(window.CATALOGO_PTBR || {}).forEach(jogo => {
        if (!vistos.has(jogo.slug)) {
            vistos.add(jogo.slug);
            lista.push(jogo);
        }
    });
    return lista.slice(0, (window.OTTO_CONFIG && window.OTTO_CONFIG.MAX_GAMES) || 30);
}

async function carregarJogos() {
    const chave = obterChaveApi();
    const maxJogos = (window.OTTO_CONFIG && window.OTTO_CONFIG.MAX_GAMES) || 30;
    const cacheKey = `otto_jogos_cache_v1_${chave ? "rawg" : "local"}`;

    if (chave) {
        try {
            const salvo = sessionStorage.getItem(cacheKey);
            if (salvo) {
                const dadosCache = JSON.parse(salvo);
                if (Array.isArray(dadosCache) && dadosCache.length > 0) {
                    estadoCatalogo.jogos = dadosCache;
                    estadoCatalogo.fonteApi = true;
                    atualizarBadgeApi(true);
                    return dadosCache;
                }
            }

            // Busca os mais populares gerais + populares para faixas Livre/10/12 para equilibrar os carrosséis
            const urlPopulares = `https://api.rawg.io/api/games?key=${encodeURIComponent(chave)}&ordering=-added&page_size=20`;
            const urlJovens = `https://api.rawg.io/api/games?key=${encodeURIComponent(chave)}&ordering=-added&esrb_rating=everyone,everyone-10-plus,teen&page_size=15`;

            const [respPop, respJov] = await Promise.all([
                fetch(urlPopulares),
                fetch(urlJovens)
            ]);

            if (!respPop.ok) {
                throw new Error(`Erro HTTP RAWG: ${respPop.status}`);
            }

            const jsonPop = await respPop.json();
            const jsonJov = respJov.ok ? await respJov.json() : { results: [] };

            const combinados = [...(jsonPop.results || []), ...(jsonJov.results || [])];
            const mapaUnicos = new Map();

            combinados.forEach(item => {
                if (item && item.slug && !mapaUnicos.has(item.slug)) {
                    mapaUnicos.set(item.slug, normalizarJogoRawg(item));
                }
            });

            const resultadoFinal = Array.from(mapaUnicos.values()).slice(0, maxJogos);
            if (resultadoFinal.length > 0) {
                sessionStorage.setItem(cacheKey, JSON.stringify(resultadoFinal));
                estadoCatalogo.jogos = resultadoFinal;
                estadoCatalogo.fonteApi = true;
                atualizarBadgeApi(true);
                return resultadoFinal;
            }
        } catch (erro) {
            console.warn("Aviso: Não foi possível carregar da API RAWG, ativando catálogo local seguro.", erro);
        }
    }

    const fallback = obterListaCatalogoLocal();
    estadoCatalogo.jogos = fallback;
    estadoCatalogo.fonteApi = false;
    atualizarBadgeApi(false);
    return fallback;
}

function atualizarBadgeApi(usandoRawg) {
    const badge = document.getElementById("apiStatusBadge");
    if (!badge) return;
    if (usandoRawg) {
        badge.textContent = "🟢 Conectado à API RAWG";
        badge.title = "Dados carregados em tempo real da API RAWG";
    } else {
        badge.textContent = "🔵 Catálogo Local (30 Jogos)";
        badge.title = "Configure sua chave em config.js para ativar a API RAWG ao vivo";
    }
}

/* ==========================================================================
   3. CARROSSÉIS, CARDS E FILTROS (PÁGINA PRINCIPAL)
   ========================================================================== */
function criarCardJogoHTML(jogo) {
    const infoClass = window.CLASSIND_INFO[jogo.classificacao] || window.CLASSIND_INFO["12"];
    const notaBr = String(jogo.nota).replace(".", ",");
    const urlDetalhe = `seriejogo.html?slug=${encodeURIComponent(jogo.slug)}`;

    return `
        <a href="${urlDetalhe}" class="game-card-link" title="Ver detalhes e classificação de ${jogo.nome}">
            <div class="game-card glass">
                <div class="game-card-thumb">
                    <img
                        src="${jogo.imagem}"
                        alt="Capa do jogo ${jogo.nome}"
                        loading="lazy"
                        onerror="this.onerror=null;this.src='img/morganaplaceholder.png';"
                    />
                    <span class="game-card-nota">★ ${notaBr}</span>
                    <img
                        src="${infoClass.icone}"
                        alt="${infoClass.rotulo}"
                        title="${infoClass.rotulo}"
                        class="game-card-classind"
                    />
                </div>
                <div class="game-card-info">
                    <span class="game-card-title">${jogo.nome}</span>
                    <span class="game-card-genre">${jogo.generos.slice(0, 2).join(" • ")}</span>
                </div>
            </div>
        </a>
    `;
}

function renderizarCarrosseis(jogos) {
    const elPopulares = document.getElementById("carrossel-populares");
    const elFamilia = document.getElementById("carrossel-familia");
    const elIntensos = document.getElementById("carrossel-intensos");
    if (!elPopulares || !elFamilia || !elIntensos) return;

    // 1º Carrossel: Os Mais Populares (primeiros 12 jogos gerais)
    const listaPopulares = jogos.slice(0, 12);

    // 2º Carrossel: Classificação Livre, 10 e 12 anos
    const listaFamilia = jogos.filter(j => ["L", "10", "12"].includes(j.classificacao));

    // 3º Carrossel: Ação, RPG e Intensos (14, 16 e 18 anos)
    const listaIntensos = jogos.filter(j => ["14", "16", "18"].includes(j.classificacao));

    elPopulares.innerHTML = listaPopulares.map(j => `<li class="item">${criarCardJogoHTML(j)}</li>`).join("");
    elFamilia.innerHTML = listaFamilia.map(j => `<li class="item">${criarCardJogoHTML(j)}</li>`).join("");
    elIntensos.innerHTML = listaIntensos.map(j => `<li class="item">${criarCardJogoHTML(j)}</li>`).join("");
}

window.rolarCarrossel = function (idLista, direcao) {
    const lista = document.getElementById(idLista);
    if (!lista) return;
    const primeiroItem = lista.querySelector(".item");
    const larguraPasso = primeiroItem ? (primeiroItem.offsetWidth + 12) * 2 : 320;
    lista.scrollBy({
        left: direcao * larguraPasso,
        behavior: "smooth"
    });
};

function normalizarTexto(txt) {
    return (txt || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

function aplicarBuscaEFiltros() {
    const secaoBusca = document.getElementById("secaoBusca");
    const secaoCarrosseis = document.getElementById("secaoCarrosseis");
    const gradeResultados = document.getElementById("gradeResultados");
    const tituloBusca = document.getElementById("tituloBusca");
    const contadorBusca = document.getElementById("contadorBusca");

    if (!secaoBusca || !secaoCarrosseis || !gradeResultados) return;

    const termo = normalizarTexto(estadoCatalogo.buscaTexto.trim());
    const filtroClass = estadoCatalogo.filtroClassificacao;
    const filtroGen = estadoCatalogo.filtroGenero;

    const temFiltroAtivo = termo !== "" || filtroClass !== "todos" || filtroGen !== "todos";

    if (!temFiltroAtivo) {
        secaoBusca.hidden = true;
        secaoCarrosseis.hidden = false;
        return;
    }

    const filtrados = estadoCatalogo.jogos.filter(jogo => {
        const bateClass = filtroClass === "todos" || jogo.classificacao === filtroClass;
        const bateGen = filtroGen === "todos" || jogo.generos.some(g => normalizarTexto(g).includes(normalizarTexto(filtroGen)));
        const infoClass = window.CLASSIND_INFO[jogo.classificacao];
        const textoAlvo = normalizarTexto(
            `${jogo.nome} ${jogo.generos.join(" ")} ${jogo.ano} ${jogo.classificacao} ${infoClass ? infoClass.curto : ""}`
        );
        const bateTermo = termo === "" || textoAlvo.includes(termo);
        return bateClass && bateGen && bateTermo;
    });

    secaoCarrosseis.hidden = true;
    secaoBusca.hidden = false;

    const partesTitulo = [];
    if (estadoCatalogo.buscaTexto.trim()) partesTitulo.push(`"${estadoCatalogo.buscaTexto.trim()}"`);
    if (filtroClass !== "todos") {
        const ic = window.CLASSIND_INFO[filtroClass];
        partesTitulo.push(`Classificação: ${ic ? ic.curto : filtroClass}`);
    }
    if (filtroGen !== "todos") partesTitulo.push(`Gênero: ${filtroGen}`);

    tituloBusca.textContent = partesTitulo.length > 0 ? `Resultados (${partesTitulo.join(" • ")})` : "Resultados";
    contadorBusca.textContent = `${filtrados.length} ${filtrados.length === 1 ? "jogo encontrado" : "jogos encontrados"}`;

    if (filtrados.length === 0) {
        gradeResultados.innerHTML = `
            <div class="estado-vazio glass2">
                <img src="img/mascote/alt.png" alt="Mascote Otto" class="estado-vazio-mascote" />
                <h4>O Otto procurou por todo o oceano, mas não achou esse jogo!</h4>
                <h5>Tente pesquisar outro nome ou limpar os filtros da barra lateral.</h5>
            </div>
        `;
    } else {
        gradeResultados.innerHTML = filtrados.map(j => criarCardJogoHTML(j)).join("");
    }
}

/* ==========================================================================
   4. PÁGINA DE DETALHES DO JOGO (seriejogo.html)
   ========================================================================== */
async function inicializarPaginaDetalhes() {
    const posterEl = document.getElementById("poster");
    if (!posterEl) return;

    const params = new URLSearchParams(window.location.search);
    const slugParam = params.get("slug");
    const idParam = params.get("id");

    const jogos = await carregarJogos();
    let jogo = jogos.find(j =>
        (slugParam && j.slug === slugParam) ||
        (idParam && String(j.id) === String(idParam))
    );

    if (!jogo && slugParam && window.CATALOGO_PTBR && window.CATALOGO_PTBR[slugParam]) {
        jogo = window.CATALOGO_PTBR[slugParam];
    }
    if (!jogo) {
        jogo = jogos[0];
    }

    // Caso a API RAWG esteja ativa e o jogo não tenha sinopse curada local, busca detalhes extras da API
    const chave = obterChaveApi();
    if (chave && jogo && (!window.CATALOGO_PTBR || !window.CATALOGO_PTBR[jogo.slug])) {
        try {
            const respDetalhe = await fetch(`https://api.rawg.io/api/games/${encodeURIComponent(jogo.slug || jogo.id)}?key=${encodeURIComponent(chave)}`);
            if (respDetalhe.ok) {
                const dadosDetalhe = await respDetalhe.json();
                if (dadosDetalhe.description_raw) {
                    const resumoCurto = dadosDetalhe.description_raw.split("\n").filter(Boolean).slice(0, 2).join(" ");
                    if (resumoCurto.length > 30) {
                        jogo.sinopse = resumoCurto;
                    }
                }
            }
        } catch (e) {
            console.warn("Detalhes extras RAWG indisponíveis:", e);
        }
    }

    if (!jogo) return;

    const infoClass = window.CLASSIND_INFO[jogo.classificacao] || window.CLASSIND_INFO["12"];
    const notaBr = String(jogo.nota).replace(".", ",");

    posterEl.src = jogo.poster || jogo.imagem;
    posterEl.alt = `Pôster de ${jogo.nome}`;
    posterEl.onerror = function () {
        this.onerror = null;
        this.src = jogo.imagem || "img/morganaplaceholder.png";
    };

    const elTitulo = document.getElementById("detalhe-titulo");
    const elMeta = document.getElementById("detalhe-meta");
    const elNota = document.getElementById("detalhe-nota");
    const elClassImg = document.getElementById("classificacao");
    const elSinopse = document.getElementById("detalhe-sinopse");
    const elBanner = document.getElementById("detalhe-classind-banner");
    const elClassTexto = document.getElementById("detalhe-classind-texto");
    const elClassGuia = document.getElementById("detalhe-classind-guia");

    if (elTitulo) elTitulo.textContent = jogo.nome;
    if (elMeta) elMeta.textContent = `${jogo.generos.join(" / ")} • ${jogo.ano}`;
    if (elNota) elNota.textContent = `★ ${notaBr}`;
    if (elClassImg) {
        elClassImg.src = infoClass.icone;
        elClassImg.alt = infoClass.rotulo;
        elClassImg.title = infoClass.rotulo;
    }
    if (elSinopse) elSinopse.textContent = jogo.sinopse;

    if (elBanner) {
        elBanner.innerHTML = `
            <img src="${infoClass.icone}" alt="${infoClass.curto}" class="banner-classind-icon" />
            <div>
                <strong>${infoClass.rotulo}</strong>
                <span>Padrão Brasileiro (ClassInd / Ministério da Justiça)</span>
            </div>
        `;
    }
    if (elClassTexto) elClassTexto.textContent = jogo.explicacaoClassificacao;
    if (elClassGuia) elClassGuia.textContent = `Critério geral da faixa (${infoClass.curto}): ${infoClass.resumoPadrao}`;
}

/* ==========================================================================
   5. AVISO DOS ÍCONES DECORATIVOS (MICROFONE/CÂMERA) E SIDEBAR RETRÁTIL
   ========================================================================== */
let toastTimeout = null;

function mostrarAvisoImplementacao(recurso) {
    let toast = document.getElementById("aero-toast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "aero-toast";
        toast.className = "aero-toast glass";
        toast.setAttribute("role", "status");
        toast.setAttribute("aria-live", "polite");
        document.body.appendChild(toast);
    }

    toast.innerHTML = `
        <div class="toast-conteudo">
            <img src="img/mascote/alt.png" alt="Otto" class="toast-mascote" />
            <span>🚧 <b>Otto avisa:</b> O recurso de ${recurso} ainda está sendo implementado!</span>
        </div>
    `;
    toast.classList.add("visivel");

    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove("visivel");
    }, 3400);
}

function configurarEventosGlobais() {
    // Botões decorativos de Microfone e Câmera com aviso de implementação
    const btnMic = document.getElementById("mic");
    const btnCam = document.getElementById("cam");

    if (btnMic) {
        btnMic.addEventListener("click", function (e) {
            e.preventDefault();
            mostrarAvisoImplementacao("pesquisa por voz (microfone)");
        });
    }
    if (btnCam) {
        btnCam.addEventListener("click", function (e) {
            e.preventDefault();
            mostrarAvisoImplementacao("busca por imagem (câmera)");
        });
    }

    // Sidebar Retrátil (Mobile e Desktop)
    const sidebar = document.getElementById("rightSidebar");
    const btnToggleSidebar = document.getElementById("btnFiltros");
    const btnFecharSidebar = document.getElementById("fecharSidebar");
    const backdrop = document.getElementById("sidebarBackdrop");

    function alternarSidebar(forcarEstado) {
        if (!sidebar) return;
        const estaAberta = sidebar.classList.contains("aberta");
        const novoEstado = typeof forcarEstado === "boolean" ? forcarEstado : !estaAberta;

        sidebar.classList.toggle("aberta", novoEstado);
        if (btnToggleSidebar) {
            btnToggleSidebar.setAttribute("aria-expanded", String(novoEstado));
            btnToggleSidebar.classList.toggle("ativo", novoEstado);
        }
        if (backdrop) {
            backdrop.classList.toggle("visivel", novoEstado);
        }
    }

    if (sidebar && btnToggleSidebar) {
        // No desktop (>= 900px) começa aberta para mostrar os filtros, mas pode ser recolhida; no mobile começa recolhida (mobile-first!)
        if (window.innerWidth >= 900) {
            alternarSidebar(true);
        } else {
            alternarSidebar(false);
        }

        btnToggleSidebar.addEventListener("click", () => alternarSidebar());
    }
    if (btnFecharSidebar) {
        btnFecharSidebar.addEventListener("click", () => alternarSidebar(false));
    }
    if (backdrop) {
        backdrop.addEventListener("click", () => alternarSidebar(false));
    }

    // Campo de Pesquisa
    const inputPesquisa = document.getElementById("pesquisa");
    const estaNaHome = Boolean(document.getElementById("carrossel-populares"));

    if (inputPesquisa) {
        if (estaNaHome) {
            inputPesquisa.addEventListener("input", function () {
                estadoCatalogo.buscaTexto = this.value;
                aplicarBuscaEFiltros();
            });
        } else {
            // Nas páginas internas (Detalhes / Sobre), pressionar Enter leva para a busca na página principal
            inputPesquisa.addEventListener("keydown", function (e) {
                if (e.key === "Enter" && this.value.trim() !== "") {
                    window.location.href = `index.html?q=${encodeURIComponent(this.value.trim())}`;
                }
            });
        }
    }

    // Botões de filtro na Sidebar (Classificação Indicativa e Gênero)
    document.querySelectorAll(".filtro-classind").forEach(botao => {
        botao.addEventListener("click", function () {
            document.querySelectorAll(".filtro-classind").forEach(b => b.classList.remove("selecionado"));
            this.classList.add("selecionado");
            estadoCatalogo.filtroClassificacao = this.dataset.rating || "todos";
            aplicarBuscaEFiltros();
            if (window.innerWidth < 900) alternarSidebar(false);
        });
    });

    document.querySelectorAll(".filtro-genero").forEach(botao => {
        botao.addEventListener("click", function () {
            document.querySelectorAll(".filtro-genero").forEach(b => b.classList.remove("selecionado"));
            this.classList.add("selecionado");
            estadoCatalogo.filtroGenero = this.dataset.genre || "todos";
            aplicarBuscaEFiltros();
            if (window.innerWidth < 900) alternarSidebar(false);
        });
    });

    const btnLimpar = document.getElementById("limparBusca");
    const btnResetSidebar = document.getElementById("resetarFiltrosSidebar");

    function limparTudo() {
        estadoCatalogo.buscaTexto = "";
        estadoCatalogo.filtroClassificacao = "todos";
        estadoCatalogo.filtroGenero = "todos";
        if (inputPesquisa) inputPesquisa.value = "";

        document.querySelectorAll(".filtro-classind").forEach(b => {
            b.classList.toggle("selecionado", b.dataset.rating === "todos");
        });
        document.querySelectorAll(".filtro-genero").forEach(b => {
            b.classList.toggle("selecionado", b.dataset.genre === "todos");
        });
        aplicarBuscaEFiltros();
    }

    if (btnLimpar) btnLimpar.addEventListener("click", limparTudo);
    if (btnResetSidebar) btnResetSidebar.addEventListener("click", limparTudo);

    // Interação divertida ao clicar no mascote Otto na Sidebar
    const cardMascote = document.getElementById("mascoteSidebarCard");
    const falaMascote = document.getElementById("mascoteFala");
    const dicasOtto = [
        "Oi! Eu sou o <b>Otto</b>! Escolha uma idade ou gênero abaixo! 🦑",
        "Sabia? O selo <b>Verde (L)</b> indica jogos livres para todas as idades!",
        "Dica do Otto: clique em qualquer jogo para entender o motivo da sua classificação!",
        "Os selos seguem o padrão oficial brasileiro do <b>Ministério da Justiça</b>!",
        "Use a barra de busca lá em cima para achar seu jogo favorito rapidinho! 🔍"
    ];
    let indiceDica = 0;

    if (cardMascote && falaMascote) {
        cardMascote.addEventListener("click", function () {
            indiceDica = (indiceDica + 1) % dicasOtto.length;
            falaMascote.innerHTML = dicasOtto[indiceDica];
        });
    }

    // Interação ao clicar no Otto grande na lateral esquerda (telas largas)
    const mascoteGrande = document.getElementById("mascoteGrandeEsquerda");
    const balaoGrande = document.getElementById("mascoteGrandeBalao");
    const falasOttoGrande = [
        "くコ:彡 Oi! Eu sou o Otto!",
        "Confira a idade indicada antes de jogar! 🎮",
        "Clique em um jogo para ver a sinopse!",
        "Projeto da E.E. Arlindo de Andrade Gomes! ✨"
    ];
    let indiceFalaGrande = 0;

    if (mascoteGrande && balaoGrande) {
        mascoteGrande.addEventListener("click", function () {
            indiceFalaGrande = (indiceFalaGrande + 1) % falasOttoGrande.length;
            balaoGrande.textContent = falasOttoGrande[indiceFalaGrande];
            mascoteGrande.classList.remove("pulo");
            void mascoteGrande.offsetWidth;
            mascoteGrande.classList.add("pulo", "mostrar-balao");
        });
    }
}

/* ==========================================================================
   6. INICIALIZAÇÃO AO CARREGAR O DOM
   ========================================================================== */
document.addEventListener("DOMContentLoaded", async function () {
    configurarEventosGlobais();

    const estaNaHome = Boolean(document.getElementById("carrossel-populares"));
    const estaNosDetalhes = Boolean(document.getElementById("poster"));

    if (estaNaHome) {
        const jogos = await carregarJogos();
        renderizarCarrosseis(jogos);

        // Se veio redirecionado com ?q=... de outra página, aplica a busca automaticamente
        const params = new URLSearchParams(window.location.search);
        const queryInicial = params.get("q");
        if (queryInicial) {
            const inputPesquisa = document.getElementById("pesquisa");
            if (inputPesquisa) inputPesquisa.value = queryInicial;
            estadoCatalogo.buscaTexto = queryInicial;
            aplicarBuscaEFiltros();
        }
    } else if (estaNosDetalhes) {
        await inicializarPaginaDetalhes();
    }
});
