# Estudo de Aparência, Design e Estrutura Atual — Projeto OttoLegal

## 1. Contexto do Projeto
Projeto desenvolvido para a **Feira de Ciências da Escola Estadual Arlindo de Andrade Gomes** (créditos em `sobre.html`). O objetivo é apresentar um catálogo interativo de jogos famosos com sinopse e explicação clara sobre suas respectivas **Classificações Indicativas**.

---

## 2. Identidade Visual e Estética (Frutiger Aero + Web Revival)
O site possui uma identidade visual muito autêntica e nostálgica que combina duas referências fortes dos anos 2000/2010:
- **Frutiger Aero / Windows 7 Aero Glass**:
  - Fundo fixo (`background-attachment: fixed`) utilizando o papel de parede clássico *Harmony* do Windows 7 sem logotipo (`img/windows-7-default-wallpaper-but-without-the-windows-logo-v0-nel71zx3lshe1.jpg`).
  - Painéis translúcidos (`#navbar`, `main`, `#rightSidebar`, `footer`) com gradiente azul-celeste vítreo:
    `linear-gradient(360deg, #93cbffb8, #1661d069, #4ea6f8cb, rgba(255, 255, 255, 0.62))`
  - Elementos `.glass` e `.glass2` (barra de pesquisa, botões circulares, botões de seta dos carrosséis e caixas de texto de detalhes) com gradiente branco translúcido, borda azul (`#1d53c2ff`) e reflexo chanfrado interno (`box-shadow: 2px 2px 2px inset #ffffff, -1px -1px 1px inset #001541ff`).
  - Barra de rolagem customizada (`::-webkit-scrollbar-thumb`) seguindo o mesmo acabamento vítreo azulado.
- **Neocities / Sadgrl's Layout Builder**:
  - Container centralizado de `max-width: 1000px` com estrutura clássica em `flexbox` (`main` à esquerda ocupando maior largura + `aside#rightSidebar` com `190px` à direita + `footer` inferior).
  - Animação retrô na aba do navegador (`script.js`) digitando `"くコ:彡"` e `"O t t o"` no `document.title`.

---

## 3. Tipografia e Paleta de Cores
- **Tipografia**:
  - Família principal: `ComicSans` com variações normal, negrito e itálico.
  - *Observação técnica*: Atualmente `style.css` carrega as fontes via URLs externas (`files.catbox.moe`), mas os arquivos `.ttf` já existem localmente no diretório `csf/`. Migrar o `@font-face` para `csf/` garantirá carregamento rápido e sem falhas no GitHub Pages.
  - Estilo de leitura: Todos os títulos (`h2` a `h6`), links e campos possuem um **contorno branco espesso** feito via `text-shadow` em múltiplas direções, garantindo contraste sobre o vidro translúcido.
- **Paleta de Cores**:
  - **Azul Real / Marinho (Textos e Bordas)**: `#004d9f` (`h2`/`.titulo`), `#196bac` (`h3`), `#000a6b` (`h4` - corpo de texto principal nos cards), `#595e8a` (`h5`), `#002570` e `#1d53c2` (bordas Aero).
  - **Destaques / Links**: Laranja vibrante `#d05c00` com contorno branco; seleção de texto em rosa claro `#ffa294` sobre fundo azul `#b9f0ff`.

---

## 4. Anatomia das Páginas Existentes

### A. Página Principal (`index.html`)
- **Cabeçalho (`#navbar`)**: Campo de busca arredondado (`#pesquisa.glass`) + ícones circulares de câmera (`#cam`) e microfone (`#mic`).
- **Conteúdo Principal (`main`)**:
  - Dois carrosséis horizontais independentes (`Popular`), utilizando `scroll-snap-type: x mandatory`, rolagem suave via `scrollBy` e botões flutuantes laterais (`←` e `→`).
  - Os cards atuais (`.item`, `150x150px`) são placeholders rosas (`#ff2f91`) prontos para receber capas dos jogos, título e selo da classificação indicativa.
- **Barra Lateral (`#rightSidebar`)**: Painel Aero atualmente vazio — excelente espaço para filtros rápidos de Classificação Indicativa (Livre, 10, 12, 14, 16, 18) ou legenda educativa para a feira de ciências.
- **Rodapé (`#footer`)**: Link **Sobre nós** (atualmente com URL placeholder da wiki *Megami Tensei*, devendo ser conectado a `sobre.html`).

### B. Página de Detalhes do Jogo (`seriejogo.html`)
- Layout dividido em duas colunas (`.bleh`):
  - **Coluna Esquerda (`#imghold` - 40%)**:
    - Pôster destacado (`#poster`, `250x400px`) com moldura Aero.
    - Título do jogo (`h3`), categoria/ano de lançamento (`h5`), nota de avaliação (`★`) acompanhada do ícone da Classificação Indicativa (`#classificacao`).
  - **Coluna Direita (`.contentmask` - 60%, com scroll próprio)**:
    - **Card 1 (`#content1.glass2` — "Sobre:")**: Espaço ideal para a **sinopse do jogo**, gêneros, plataformas e desenvolvedora.
    - **Card 2 (`#content2.glass2` — atualmente "✦ Visão Geral (IA):")**: Espaço perfeito para a **explicação detalhada da Classificação Indicativa** (faixa etária recomendada, descritores de conteúdo como violência, linguagem ou compras online, e orientação para pais/jogadores).

### C. Página Sobre (`sobre.html`)
- Créditos completos das alunas, orientadores e ferramentas utilizadas. Precisa apenas de navegação de retorno para a página principal (`index.html`) e link correto no rodapé de todas as páginas.

---

## 5. Pontos Técnicos a Aprimorar no Desenvolvimento
1. **Compatibilidade 100% com GitHub Pages**: Caminhos relativos limpos, sem necessidade de backend Node/PHP, e substituição de links externos frágeis (`catbox.moe` e `assets/icon2.png` inexistente) por recursos locais (`csf/` e `img/`).
2. **Unificação do CSS e JS**: Unificar classes repetidas (`.list`/`.list2`, `.item`/`.item2`, `.glass`/`.glass2`) preservando fielmente a estética Frutiger Aero criada pelas autoras, além de corrigir pequenos detalhes (ex.: `margin-top: px;` na linha 195 e rotação invertida da seta mobile na linha 569).
3. **Sistema de Busca e Navegação**: Permitir pesquisar jogos em tempo real na barra `#pesquisa` (filtrando os 20–30 jogos mais famosos por nome, gênero ou classificação) e abrir `seriejogo.html?id=<slug-ou-id>` ao clicar em qualquer jogo.
