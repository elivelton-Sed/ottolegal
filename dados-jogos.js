/**
 * Base Educativa de Classificação Indicativa (ClassInd / Ministério da Justiça)
 * + Dicionário PT-BR e Catálogo de Segurança para os Top 30 Jogos
 */

window.CLASSIND_INFO = {
    "L": {
        codigo: "L",
        rotulo: "Livre para todos os públicos",
        curto: "Livre",
        icone: "img/classind/L.svg",
        cor: "#00a651",
        resumoPadrao: "Jogos com classificação Livre não contêm violência real, linguagem imprópria ou temas sensíveis. Podem apresentar fantasia lúdica, esportes, quebra-cabeças ou corridas seguras para crianças e famílias."
    },
    "10": {
        codigo: "10",
        rotulo: "Não recomendado para menores de 10 anos",
        curto: "10 anos",
        icone: "img/classind/10.svg",
        cor: "#0095da",
        resumoPadrao: "Indicado para crianças a partir de 10 anos. Pode conter violência fantasiosa leve (como batalhas cartunescas sem sangue), pequenos sustos ou tensão moderada em aventuras."
    },
    "12": {
        codigo: "12",
        rotulo: "Não recomendado para menores de 12 anos",
        curto: "12 anos",
        icone: "img/classind/12.svg",
        cor: "#d99b00",
        resumoPadrao: "Recomendado a partir de 12 anos. Pode apresentar combates de ação estilizados, linguagem levemente áspera, insinuações sutis ou interações competitivas online."
    },
    "14": {
        codigo: "14",
        rotulo: "Não recomendado para menores de 14 anos",
        curto: "14 anos",
        icone: "img/classind/14.svg",
        cor: "#f58220",
        resumoPadrao: "Recomendado a partir de 14 anos. Contém violência moderada, conflitos dramáticos mais sérios, presença moderada de sangue ou linguagem imprópria ocasional."
    },
    "16": {
        codigo: "16",
        rotulo: "Não recomendado para menores de 16 anos",
        curto: "16 anos",
        icone: "img/classind/16.svg",
        cor: "#ed1c24",
        resumoPadrao: "Recomendado para adolescentes mais velhos (16+). Inclui violência intensa, tiroteios, temas psicológicos ou sociais densos, sangue visível e linguagem imprópria frequente."
    },
    "18": {
        codigo: "18",
        rotulo: "Não recomendado para menores de 18 anos",
        curto: "18 anos",
        icone: "img/classind/18.svg",
        cor: "#141414",
        resumoPadrao: "Exclusivo para adultos (18+). Apresenta violência extrema ou gráfica, crueldade, crimes explícitos, uso de drogas lícitas/ilícitas, conteúdo sexual ou linguagem chula constante."
    }
};

/**
 * Converte o padrão americano ESRB (retornado pela API RAWG) para o ClassInd Brasileiro
 * caso o jogo não esteja mapeado manualmente no dicionário abaixo.
 */
window.converterEsrbParaClassInd = function (esrbSlug, generos) {
    const listaGeneros = (generos || []).map(g => g.toLowerCase());
    switch (esrbSlug) {
        case "everyone":
            return "L";
        case "everyone-10-plus":
            return "10";
        case "teen":
            return listaGeneros.some(g => g.includes("shooter") || g.includes("tiro") || g.includes("fighting")) ? "14" : "12";
        case "mature":
            return listaGeneros.some(g => g.includes("shooter") || g.includes("tiro")) ? "18" : "16";
        case "adults-only":
            return "18";
        default:
            if (listaGeneros.some(g => g.includes("racing") || g.includes("sports") || g.includes("puzzle"))) return "L";
            if (listaGeneros.some(g => g.includes("platformer") || g.includes("family"))) return "10";
            if (listaGeneros.some(g => g.includes("shooter"))) return "16";
            return "12";
    }
};

/**
 * Dicionário curado em Português (PT-BR) para enriquecer os dados da API RAWG
 * e também funcionar como catálogo completo de 30 jogos famosos!
 */
window.CATALOGO_PTBR = {
    "grand-theft-auto-v": {
        id: 3498,
        slug: "grand-theft-auto-v",
        nome: "Grand Theft Auto V",
        ano: "2013",
        nota: "9.2",
        generos: ["Ação", "Mundo Aberto"],
        classificacao: "18",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/271590/header.jpg",
        poster: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/271590/library_600x900.jpg",
        sinopse: "Na gigantesca metrópole de Los Santos, três criminosos muito diferentes — Michael, Franklin e Trevor — arriscam tudo em uma série de assaltos ousados e perigosos para sobreviver em um mundo implacável.",
        explicacaoClassificacao: "Classificado para maiores de 18 anos pelo Ministério da Justiça devido à presença de violência extrema, atividades criminosas explícitas, uso de drogas, conteúdo sexual e linguagem chula constante."
    },
    "the-witcher-3-wild-hunt": {
        id: 3328,
        slug: "the-witcher-3-wild-hunt",
        nome: "The Witcher 3: Wild Hunt",
        ano: "2015",
        nota: "9.4",
        generos: ["RPG", "Aventura", "Mundo Aberto"],
        classificacao: "16",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/header.jpg",
        poster: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/library_600x900.jpg",
        sinopse: "Você controla Geralt de Rívia, um caçador de monstros profissional em busca de Ciri, sua filha adotiva perseguida pela misteriosa Caçada Selvagem em um continente devastado pela guerra.",
        explicacaoClassificacao: "Não recomendado para menores de 16 anos por conter combates intensos com espadas e desmembramentos, sangue, nudez/conteúdo sexual, consumo de álcool e temas maduros de guerra."
    },
    "portal-2": {
        id: 4200,
        slug: "portal-2",
        nome: "Portal 2",
        ano: "2011",
        nota: "9.5",
        generos: ["Puzzle", "Plataforma", "Aventura"],
        classificacao: "10",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/620/header.jpg",
        poster: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/620/library_600x900.jpg",
        sinopse: "Usando uma arma científica que cria portais interdimensionais, Chell precisa resolver enigmas inteligentes de física para escapar dos laboratórios da Aperture Science ao lado dos robôs Wheatley e GLaDOS.",
        explicacaoClassificacao: "Classificação 10 anos: focado em raciocínio lógico e física sem sangue ou violência humana, apresentando apenas perigos robóticos leves e humor ácido suave."
    },
    "minecraft": {
        id: 22509,
        slug: "minecraft",
        nome: "Minecraft",
        ano: "2011",
        nota: "9.3",
        generos: ["Sandbox", "Sobrevivência", "Criativo"],
        classificacao: "L",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1672970/header.jpg",
        poster: "https://upload.wikimedia.org/wikipedia/pt/9/9c/Minecraft_capa.png",
        sinopse: "Um mundo infinito feito inteiramente de blocos onde você pode explorar cavernas, coletar recursos, construir desde casas simples até cidades inteiras e sobreviver a criaturas noturnas.",
        explicacaoClassificacao: "Classificação Livre (com orientação sobre interações online): estimula a criatividade e construção; o combate contra monstros em blocos é totalmente fantasioso e sem sangue."
    },
    "rocket-league": {
        id: 3272,
        slug: "rocket-league",
        nome: "Rocket League",
        ano: "2015",
        nota: "8.7",
        generos: ["Esporte", "Corrida", "Multiplayer"],
        classificacao: "L",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/252950/header.jpg",
        poster: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/252950/library_600x900.jpg",
        sinopse: "Uma mistura eletrizante de futebol arcade com carros movidos a foguete! Faça acrobacias aéreas, defesas incríveis e gols em partidas rápidas solo ou em equipe.",
        explicacaoClassificacao: "Livre para todos os públicos: jogo esportivo sem violência, sangue ou linguagem imprópria. Possui apenas partidas online e compras opcionais de itens cosméticos."
    },
    "stardew-valley": {
        id: 654,
        slug: "stardew-valley",
        nome: "Stardew Valley",
        ano: "2016",
        nota: "9.1",
        generos: ["RPG", "Simulação", "Indie"],
        classificacao: "10",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/header.jpg",
        poster: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/library_600x900.jpg",
        sinopse: "Você herda a antiga fazenda do seu avô no Vale do Orvalho. Plante colheitas, cuide de animais, pesque, explore cavernas misteriosas e faça amizade com os moradores da vila.",
        explicacaoClassificacao: "Não recomendado para menores de 10 anos por conter combate fantasioso simples nas minas e diálogos pontuais sobre dilemas cotidianos dos moradores (como tristeza ou bebidas artesanais)."
    },
    "forza-horizon-5": {
        id: 622492,
        slug: "forza-horizon-5",
        nome: "Forza Horizon 5",
        ano: "2021",
        nota: "9.0",
        generos: ["Corrida", "Mundo Aberto", "Esporte"],
        classificacao: "L",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1551360/header.jpg",
        poster: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1551360/library_600x900.jpg",
        sinopse: "Explore as paisagens vibrantes do México — de desertos e selvas a vulcões ativos — pilotando centenas dos carros mais incríveis do mundo no Festival Horizon.",
        explicacaoClassificacao: "Livre para todas as idades: jogo de corrida festivo sem ferimentos aos pilotos ou violência, seguro para crianças, jovens e adultos."
    },
    "red-dead-redemption-2": {
        id: 28,
        slug: "red-dead-redemption-2",
        nome: "Red Dead Redemption 2",
        ano: "2018",
        nota: "9.6",
        generos: ["Ação", "Aventura", "Mundo Aberto"],
        classificacao: "18",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/header.jpg",
        poster: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/library_600x900.jpg",
        sinopse: "Estados Unidos, 1899. O fora da lei Arthur Morgan e a gangue Van der Linde precisam fugir de agentes federais e caçadores de recompensas enquanto o Velho Oeste chega ao fim.",
        explicacaoClassificacao: "Classificação 18 anos devido à violência realista com armas de fogo no Velho Oeste, sangue gráfico, assaltos, consumo de álcool/tabaco e temas adultos intensos."
    },
    "hollow-knight": {
        id: 9767,
        slug: "hollow-knight",
        nome: "Hollow Knight",
        ano: "2017",
        nota: "9.2",
        generos: ["Plataforma", "Aventura", "Indie"],
        classificacao: "10",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/367520/header.jpg",
        poster: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/367520/library_600x900.jpg",
        sinopse: "Aventure-se pelas profundezas de Hallownest, um antigo reino subterrâneo de insetos desenhado à mão. Domine habilidades ágeis, enfrente chefes épicos e desvende segredos antigos.",
        explicacaoClassificacao: "Classificado como 10 anos por apresentar atmosfera sombria e combates de espada entre insetos estilizados, sem violência gráfica realista."
    },
    "terraria": {
        id: 422,
        slug: "terraria",
        nome: "Terraria",
        ano: "2011",
        nota: "8.9",
        generos: ["Aventura", "Sandbox", "Indie"],
        classificacao: "12",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/105600/header.jpg",
        poster: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/105600/library_600x900.jpg",
        sinopse: "Cave, lute, explore e construa em um mundo 2D cheio de biomas mágicos, tesouros escondidos e dezenas de chefes desafiadores para enfrentar sozinho ou com amigos.",
        explicacaoClassificacao: "Recomendado para maiores de 12 anos por apresentar combates constantes contra monstros em pixel art, efeitos pixelados de dano/sangue leve e criaturas assustadoras."
    },
    "persona-5-royal": {
        id: 339958,
        slug: "persona-5-royal",
        nome: "Persona 5 Royal",
        ano: "2019",
        nota: "9.5",
        generos: ["RPG", "Aventura"],
        classificacao: "16",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1687950/header.jpg",
        poster: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1687950/library_600x900.jpg",
        sinopse: "Viva a rotina escolar em Tóquio durante o dia e lidere os Phantom Thieves à noite, invadindo o Metaverso para despertar corações corrompidos usando o poder dos Personas.",
        explicacaoClassificacao: "Classificação 16 anos: aborda críticas sociais e psicológicas profundas (assédio, abuso de autoridade), além de violência estilizada em batalhas e linguagem imprópria."
    },
    "the-elder-scrolls-v-skyrim": {
        id: 5679,
        slug: "the-elder-scrolls-v-skyrim",
        nome: "The Elder Scrolls V: Skyrim",
        ano: "2011",
        nota: "9.3",
        generos: ["RPG", "Aventura", "Mundo Aberto"],
        classificacao: "16",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/489830/header.jpg",
        poster: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/489830/library_600x900.jpg",
        sinopse: "Dragões ancestrais retornaram à província gelada de Skyrim. Como o lendário Dragonborn, domine gritos místicos, magias e armas em um mundo de fantasia épica sem limites.",
        explicacaoClassificacao: "Não recomendado para menores de 16 anos devido aos combates medievais com espadas e magias, presença de sangue, execuções em combate e consumo de bebidas fictícias."
    },
    "counter-strike-global-offensive": {
        id: 4291,
        slug: "counter-strike-global-offensive",
        nome: "Counter-Strike 2 (CS:GO)",
        ano: "2012",
        nota: "8.6",
        generos: ["Tiro", "Ação", "Multiplayer"],
        classificacao: "16",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/730/header.jpg",
        poster: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/730/library_600x900.jpg",
        sinopse: "O clássico jogo tático de tiro em primeira pessoa em equipes, onde Contra-Terroristas e Terroristas se enfrentam em rodadas estratégicas de precisão e trabalho em equipe.",
        explicacaoClassificacao: "Classificado para 16 anos por conter tiroteios realistas com armas de fogo, efeitos de sangue, temática de conflito armado, chat de voz online sem filtro e compras no jogo."
    },
    "portal": {
        id: 13536,
        slug: "portal",
        nome: "Portal",
        ano: "2007",
        nota: "9.1",
        generos: ["Puzzle", "Plataforma"],
        classificacao: "12",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/400/header.jpg",
        poster: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/400/library_600x900.jpg",
        sinopse: "Acorde em uma câmara de testes misteriosa guiada pela inteligência artificial GLaDOS e resolva desafios espaciais abrindo portais entre paredes, pisos e tetos.",
        explicacaoClassificacao: "Classificação 12 anos: apesar de focado em quebra-cabeças, traz torretas de defesa que disparam ao detectar o jogador e tensão psicológica leve na história."
    },
    "celeste": {
        id: 50738,
        slug: "celeste",
        nome: "Celeste",
        ano: "2018",
        nota: "9.2",
        generos: ["Plataforma", "Indie", "Aventura"],
        classificacao: "10",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/504230/header.jpg",
        poster: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/504230/library_600x900.jpg",
        sinopse: "Ajude a jovem Madeline a enfrentar seus medos internos e superar centenas de desafios precisos de plataforma em sua jornada até o topo da Montanha Celeste.",
        explicacaoClassificacao: "Não recomendado para menores de 10 anos por abordar de forma sensível e educativa temas emocionais como ansiedade, insegurança e superação pessoal, além de perigos de plataforma."
    },
    "cuphead": {
        id: 28154,
        slug: "cuphead",
        nome: "Cuphead",
        ano: "2017",
        nota: "8.9",
        generos: ["Ação", "Plataforma", "Indie"],
        classificacao: "10",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/268910/header.jpg",
        poster: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/268910/library_600x900.jpg",
        sinopse: "Inspirado nos desenhos animados da década de 1930 com aquarelas pintadas à mão e trilha de jazz, acompanhe Cuphead e Mugman em batalhas intensas contra chefes criativos.",
        explicacaoClassificacao: "Classificação 10 anos: apresenta violência totalmente cartunesca (estilo desenho clássico) e referências visuais cômicas a charutos e cassinos antigos."
    },
    "subnautica": {
        id: 10035,
        slug: "subnautica",
        nome: "Subnautica",
        ano: "2018",
        nota: "8.8",
        generos: ["Sobrevivência", "Aventura", "Mundo Aberto"],
        classificacao: "12",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/264710/header.jpg",
        poster: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/264710/library_600x900.jpg",
        sinopse: "Após a queda de sua nave espacial em um planeta oceânico alienígena, mergulhe em recifes coloridos e fossas abissais construindo submarinos e bases para sobreviver.",
        explicacaoClassificacao: "Classificado como 12 anos por conter tensão e sustos em águas profundas com criaturas marinhas gigantes e desafios de sobrevivência."
    },
    "among-us": {
        id: 28026,
        slug: "among-us",
        nome: "Among Us",
        ano: "2018",
        nota: "8.1",
        generos: ["Multiplayer", "Casual", "Estratégia"],
        classificacao: "10",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/945360/header.jpg",
        poster: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/945360/library_600x900.jpg",
        sinopse: "Trabalhe em equipe para preparar sua nave espacial para a decolagem, mas tome cuidado: um ou mais jogadores da tripulação são Impostores tentando sabotar a missão!",
        explicacaoClassificacao: "Classificação 10 anos: as eliminações feitas pelos impostores têm animações cartunescas rápidas, além de contar com chat online entre jogadores."
    },
    "overwatch-2": {
        id: 494384,
        slug: "overwatch-2",
        nome: "Overwatch 2",
        ano: "2022",
        nota: "8.0",
        generos: ["Tiro", "Ação", "Multiplayer"],
        classificacao: "12",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2357570/header.jpg",
        poster: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2357570/library_600x900.jpg",
        sinopse: "Jogo de ação em equipe estrelado por heróis carismáticos do futuro, cada um com poderes únicos para proteger objetivos e cooperar em arenas ao redor do mundo.",
        explicacaoClassificacao: "Não recomendado para menores de 12 anos por apresentar combates futuristas com armas de energia e projéteis, sem mutilação gráfica, além de chat online."
    },
    "horizon-zero-dawn": {
        id: 278,
        slug: "horizon-zero-dawn",
        nome: "Horizon Zero Dawn",
        ano: "2017",
        nota: "9.0",
        generos: ["Ação", "RPG", "Mundo Aberto"],
        classificacao: "14",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1151640/header.jpg",
        poster: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1151640/library_600x900.jpg",
        sinopse: "Em um futuro distante onde máquinas colossais dominam a natureza, a jovem caçadora Aloy parte em uma jornada para descobrir sua origem e o mistério da queda da civilização antiga.",
        explicacaoClassificacao: "Classificação 14 anos: apresenta combates com arco e lança principalmente contra criaturas robóticas, conflitos entre tribos humanas com sangue moderado e linguagem leve."
    },
    "hades": {
        id: 274755,
        slug: "hades",
        nome: "Hades",
        ano: "2020",
        nota: "9.3",
        generos: ["Ação", "RPG", "Indie"],
        classificacao: "14",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1145360/header.jpg",
        poster: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1145360/library_600x900.jpg",
        sinopse: "Como Zagreus, o príncipe imortal do Submundo grego, receba bênçãos dos deuses do Olimpo como Zeus e Atena para desafiar o próprio Hades e escapar das profundezas.",
        explicacaoClassificacao: "Não recomendado para menores de 14 anos devido aos combates ágeis contra monstros mitológicos com efeitos visuais de sangue estilizado e diálogos maduros da mitologia grega."
    },
    "tomb-raider": {
        id: 5286,
        slug: "tomb-raider",
        nome: "Tomb Raider",
        ano: "2013",
        nota: "8.8",
        generos: ["Ação", "Aventura"],
        classificacao: "16",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/203160/header.jpg",
        poster: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/203160/library_600x900.jpg",
        sinopse: "Acompanhe a primeira grande expedição arqueológica da jovem Lara Croft, que após um naufrágio precisa aprender a sobreviver aos perigos mortais da ilha misteriosa de Yamatai.",
        explicacaoClassificacao: "Classificado para 16 anos por conter cenas intensas de perigo e sobrevivência, combates com armas, ferimentos visíveis e linguagem imprópria."
    },
    "bioshock-infinite": {
        id: 4062,
        slug: "bioshock-infinite",
        nome: "BioShock Infinite",
        ano: "2013",
        nota: "9.1",
        generos: ["Tiro", "Ação", "Aventura"],
        classificacao: "16",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/8870/header.jpg",
        poster: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/8870/library_600x900.jpg",
        sinopse: "Em 1912, o ex-detetive Booker DeWitt é enviado à incrível cidade flutuante de Columbia, entre as nuvens, para resgatar Elizabeth, uma jovem com poderes de abrir fendas no tempo.",
        explicacaoClassificacao: "Classificação 16 anos: contém combates intensos em primeira pessoa, uso de poderes especiais e armas, presença de sangue e discussões históricas sobre extremismo."
    },
    "life-is-strange-episode-1-2": {
        id: 3439,
        slug: "life-is-strange-episode-1-2",
        nome: "Life is Strange",
        ano: "2015",
        nota: "8.7",
        generos: ["Aventura", "Narrativo"],
        classificacao: "16",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/319630/header.jpg",
        poster: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/319630/library_600x900.jpg",
        sinopse: "Max Caulfield, uma estudante de fotografia, descobre que pode voltar no tempo ao salvar sua melhor amiga Chloe Price. Juntas, elas investigam os segredos de Arcadia Bay.",
        explicacaoClassificacao: "Não recomendado para menores de 16 anos por tratar de temas sensíveis do universo adolescente e adulto, como bullying severo, desaparecimento, drogas e linguagem imprópria."
    },
    "elden-ring": {
        id: 326243,
        slug: "elden-ring",
        nome: "Elden Ring",
        ano: "2022",
        nota: "9.6",
        generos: ["RPG", "Ação", "Mundo Aberto"],
        classificacao: "16",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg",
        poster: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/library_600x900.jpg",
        sinopse: "Levante-se, Maculado, e seja guiado pela graça para portar o poder do Anel Prístino e se tornar um Lorde nas vastas e misteriosas Terras Intermédias.",
        explicacaoClassificacao: "Classificação 16 anos: apresenta fantasia sombria com criaturas grotescas, batalhas intensas de espadas e magia, sangue e atmosfera de terror moderado."
    },
    "cyberpunk-2077": {
        id: 41494,
        slug: "cyberpunk-2077",
        nome: "Cyberpunk 2077",
        ano: "2020",
        nota: "8.6",
        generos: ["RPG", "Ação", "Mundo Aberto"],
        classificacao: "18",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/header.jpg",
        poster: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/library_600x900.jpg",
        sinopse: "Na megalópole futurista de Night City, obcecada por poder e modificações cibernéticas, você joga como V em busca de um implante único que guarda o segredo da imortalidade.",
        explicacaoClassificacao: "Exclusivo para maiores de 18 anos devido à violência gráfica intensa, mutilação cibernética, conteúdo sexual/nudez, drogas sintéticas e linguagem explícita."
    },
    "doom": {
        id: 2454,
        slug: "doom",
        nome: "DOOM (2016)",
        ano: "2016",
        nota: "8.9",
        generos: ["Tiro", "Ação"],
        classificacao: "18",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/379720/header.jpg",
        poster: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/379720/library_600x900.jpg",
        sinopse: "Uma instalação de pesquisa em Marte foi invadida por hordas implacáveis de demônios. Como o lendário DOOM Slayer, enfrente o caos em combates de altíssima velocidade.",
        explicacaoClassificacao: "Classificado como 18 anos por conter violência extrema e sangrenta contra monstros demoníacos, finalizações viscerais de combate e cenários de terror."
    },
    "left-4-dead-2": {
        id: 12020,
        slug: "left-4-dead-2",
        nome: "Left 4 Dead 2",
        ano: "2009",
        nota: "8.9",
        generos: ["Tiro", "Ação", "Multiplayer"],
        classificacao: "18",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/550/header.jpg",
        poster: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/550/library_600x900.jpg",
        sinopse: "Ambientado em um apocalipse zumbi cooperativo, quatro sobreviventes precisam atravessar cidades e pântanos trabalhando juntos para alcançar os pontos de resgate.",
        explicacaoClassificacao: "Não recomendado para menores de 18 anos por apresentar violência gráfica constante contra hordas de zumbis, sangue intenso e atmosfera de terror."
    },
    "half-life-2": {
        id: 13537,
        slug: "half-life-2",
        nome: "Half-Life 2",
        ano: "2004",
        nota: "9.4",
        generos: ["Tiro", "Ação", "Aventura"],
        classificacao: "16",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/220/header.jpg",
        poster: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/220/library_600x900.jpg",
        sinopse: "O cientista Gordon Freeman desperta na Cidade 17, dominada pelo império alienígena Combine, e lidera a resistência humana usando ciência e a famosa Arma de Gravidade.",
        explicacaoClassificacao: "Classificado para 16 anos devido aos tiroteios de ficção científica, criaturas alienígenas assustadoras, presença de sangue e tensão em cenários distópicos."
    },
    "limbo": {
        id: 1030,
        slug: "limbo",
        nome: "LIMBO",
        ano: "2010",
        nota: "8.5",
        generos: ["Puzzle", "Plataforma", "Indie"],
        classificacao: "14",
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/48000/header.jpg",
        poster: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/48000/library_600x900.jpg",
        sinopse: "Em um mundo monocromático de luz e sombras, um garoto entra no misterioso Limbo enfrentando armadilhas engenhosas e aranhas gigantes em busca de sua irmã.",
        explicacaoClassificacao: "Classificação 14 anos: embora seja todo em silhuetas preto e branco sem sangue colorido, contém armadilhas sombrias e mortes impactantes caso o jogador erre os saltos."
    }
};

// Apelidos extras de slugs da RAWG para garantir casamento automático
window.CATALOGO_PTBR["life-is-strange"] = window.CATALOGO_PTBR["life-is-strange-episode-1-2"];
