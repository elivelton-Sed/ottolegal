# Guia Passo a Passo: Chave Gratuita da API RAWG e Publicação no GitHub Pages

Este guia mostra como criar sua chave gratuita na **RAWG Video Games Database API**, conectá-la ao projeto **OttoLegal** em menos de 2 minutos e publicar o site gratuitamente no **GitHub Pages**.

---

## Parte 1 — Como Criar sua Chave Gratuita (API Key) na RAWG

A RAWG oferece um plano **100% gratuito** (até **20.000 requisições por mês**, sem precisar cadastrar cartão de crédito) e possui CORS liberado para funcionar direto no navegador e no GitHub Pages.

1. Acesse o portal oficial da API da RAWG:
   👉 **[https://rawg.io/apidocs](https://rawg.io/apidocs)**
2. Clique no botão **"Get API Key"**.
3. Caso ainda não tenha conta:
   - Clique em **"Sign up"** (Criar conta).
   - Preencha um nome de usuário, seu e-mail e uma senha (ou entre usando conta existente) e confirme o e-mail caso solicitado.
4. Após entrar na conta, você verá um formulário curto pedindo o motivo de uso da chave gratuita. Preencha assim:
   - **App / Project Name**: `OttoLegal - Feira de Ciencias`
   - **URL (opcional)**: Pode colocar o link futuro do seu GitHub Pages (ex.: `https://seu-usuario.github.io/ottolegal`) ou deixar seu perfil do GitHub.
   - **Description**: `Educational school science fair project showing popular video games and age ratings.`
   - Marque a opção **Non-commercial / Personal / Educational**.
5. Pronto! Na tela aparecerá um código alfanumérico parecido com `a1b2c3d4e5f67890123456789abcdef0`. **Copie essa chave!**

---

## Parte 2 — Onde Colar a Chave no Código

Você não precisa mexer no HTML nem procurar linhas escondidas no JavaScript principal: criamos um arquivo exclusivo para isso!

1. Na pasta raiz do projeto, abra o arquivo **`config.js`**.
2. Localize a linha `RAWG_API_KEY: "",` e cole sua chave entre as aspas:

```javascript
window.OTTO_CONFIG = {
    RAWG_API_KEY: "COLE_SUA_CHAVE_AQUI",
    MAX_GAMES: 30
};
```

3. Salve o arquivo (`Ctrl + S`).

### Como saber se funcionou?
- Abra o site e olhe no final da **barra lateral de Filtros** (`🎛️ Filtros`):
  - Sem chave configurada, o selo mostra: **`🔵 Catálogo Local (30 Jogos)`** *(nosso modo de segurança para o site nunca ficar fora do ar, mesmo se a internet da escola falhar!)*.
  - Com a chave válida configurada, o selo muda automaticamente para: **`🟢 Conectado à API RAWG`**!

---

## Parte 3 — Como Funciona a Integração no Código (`script.js` e `dados-jogos.js`)

Para caso você queira explicar para os avaliadores na **Feira de Ciências**:
1. **Busca na API (`script.js`)**: A função `carregarJogos()` faz requisições `fetch()` assíncronas para `https://api.rawg.io/api/games`, buscando os jogos mais populares gerais (`ordering=-added`) e os mais populares das faixas Livre/Juvenil (`esrb_rating=everyone,everyone-10-plus,teen`), limitando aos **30 jogos mais famosos**.
2. **Cache Inteligente (`sessionStorage`)**: Os dados recebidos ficam salvos na memória da aba do navegador durante a visita. Assim, trocar da página inicial (`index.html`) para a página de detalhes (`seriejogo.html`) é instantâneo e economiza sua cota da API!
3. **Tradução e Classificação Brasileira (`dados-jogos.js`)**: Como a RAWG envia dados em inglês e no padrão americano (*ESRB*), o sistema cruza o `slug` e a faixa etária com nossa base do **ClassInd (Ministério da Justiça — L, 10, 12, 14, 16, 18)** para exibir os selos oficiais brasileiros, a sinopse em português e a justificativa educativa de cada classificação.

---

## Parte 4 — Como Publicar no GitHub Pages (Passo a Passo para Conta Nova!)

Criamos um tutorial completo e detalhado do zero para contas recém-criadas no GitHub (incluindo como subir os arquivos pelo navegador sem precisar instalar nada e evitar erros comuns):

👉 Abra o arquivo **[COMO-PUBLICAR-GITHUB-PAGES.md](COMO-PUBLICAR-GITHUB-PAGES.md)**!
