# Guia Completo para Iniciantes: Como Colocar o Site no GitHub Pages (Do Zero!)

Parabéns por criar sua conta no GitHub! 🎉
Este passo a passo foi feito especialmente para quem acabou de criar uma conta nova e quer colocar o site no ar gratuitamente, **sem precisar saber comandos complicados de terminal**.

---

## Passo 0 — Confirme o E-mail da sua Conta Nova (Muito Importante!)

Antes de começar, abra a caixa de entrada do e-mail que você usou para criar a conta no GitHub e **clique no link de confirmação enviado pelo GitHub**.
> 💡 **Por que isso é importante?** Contas recém-criadas que ainda não verificaram o e-mail ficam com o botão do *GitHub Pages* bloqueado até confirmar!

---

## Passo 1 — Criar o Repositório (A "Pasta" do seu Site no GitHub)

1. Entre em **[https://github.com](https://github.com)** e faça login na sua conta.
2. No canto superior direito da tela, clique no botão **`+`** (ao lado da sua foto de perfil) e escolha **"New repository"** *(Novo repositório)*.
3. Preencha os campos desta forma:
   - **Repository name** *(Nome do repositório)*: digite `ottolegal` *(sem espaços nem acentos — esse nome vai aparecer no link do seu site!)*.
   - **Description (optional)**: pode escrever `Catálogo de jogos e classificação indicativa - Feira de Ciências`.
   - **Public / Private**: deixe marcado como **Public** *(Público)*.
     ⚠️ **Atenção:** No plano gratuito do GitHub, o GitHub Pages **só funciona se o repositório for Public**!
   - **Add a README file**: marque a caixinha **✅ Add a README file** *(isso facilita muito na hora de enviar os arquivos pelo navegador!)*.
4. Role até o final da página e clique no botão verde **"Create repository"**.

---

## Passo 2 — Enviar os Arquivos do Projeto (Pelo Navegador, Sem Instalar Nada!)

Agora você já está dentro da página do seu repositório `ottolegal`. Vamos colocar os arquivos lá dentro:

1. Lembre-se: se você já criou sua chave da API (seguindo o arquivo `COMO-CONFIGURAR-API.md`), verifique se já colou ela dentro do arquivo **`config.js`** e salvou antes de enviar!
2. Na página do seu repositório no GitHub, clique no botão **"Add file"** (perto do botão verde `<> Code`) e escolha **"Upload files"**.
3. Abra o Explorador de Arquivos do Windows na pasta do seu projeto:
   📂 **`X:\OTTO\ottolegal\ottolegal`**
4. Selecione **todos os arquivos e subpastas que estão DENTRO dessa pasta** (`Ctrl + A`), ou seja:
   - `index.html`
   - `seriejogo.html`
   - `sobre.html`
   - `style.css`
   - `config.js`
   - `dados-jogos.js`
   - `script.js`
   - pasta `img`
   - pasta `csf`
5. **Arraste todos eles juntos** para a caixa cinza no navegador onde está escrito *"Drag files here to add them to your repository"*.

> ⚠️ **PASTAS NÃO ESTÃO SUBINDO? VEJA COMO RESOLVER NA HORA:**
> 1. **Não clique em *"choose your files"* para pastas**: a janela de "Abrir arquivo" do Windows não envia pastas! Para subir pastas no *Upload files*, você precisa deixar a janela do Windows Explorer aberta ao lado do navegador e **arrastar com o mouse** as pastas `img` e `csf` para dentro do retângulo cinza.
> 2. **Truque infalível (Editor Web do GitHub — Tecla `.`)**: Na página inicial do seu repositório no GitHub, aperte a tecla **`.` (ponto final)** no seu teclado! Vai abrir o **VS Code online do próprio GitHub**. Basta arrastar as pastas `img` e `csf` para a coluna da esquerda (*Explorer*), clicar no terceiro ícone da barra lateral (*Source Control*), escrever `Subindo site` e clicar em **Commit & Push**! Todas as pastas e subpastas (`img/mascote`, `img/classind`) sobem na hora!

6. Aguarde alguns segundos até todas as barrinhas de carregamento terminarem de subir (são cerca de 25 arquivos leves).
7. Role a página até o final, na caixa **"Commit changes"**, e clique no botão verde **"Commit changes"**.
8. Aguarde a página processar. Quando terminar, você verá `index.html`, `style.css`, `img`, `csf` listados na tela inicial do seu repositório!

---

## Passo 3 — Ativar o GitHub Pages e Gerar o Link do Site

Com os arquivos enviados, faltam só 4 cliques para o site entrar no ar:

1. No menu do topo do seu repositório, clique na aba **⚙️ Settings** *(Configurações — é a última aba à direita)*.
2. Na coluna lateral esquerda, desça um pouco até a seção *"Code and automation"* e clique em **Pages**.
3. Em **Build and deployment**:
   - Em **Source**, mantenha selecionado **"Deploy from a branch"**.
   - Logo abaixo, em **Branch**, onde está escrito `None`, clique e selecione **`main`**.
   - Ao lado de `main`, mantenha a pasta **`/ (root)`** selecionada.
   - Clique no botão **"Save"**.
4. **Aguarde de 1 a 3 minutos** enquanto o GitHub constrói o site pela primeira vez!
5. Atualize a mesma página (`F5`). Vai aparecer um quadro no topo dizendo:
   > 🌐 **Your site is live at `https://SEU-USUARIO.github.io/ottolegal/`**
   Clique em **"Visit site"** e pronto — seu site já está funcionando na internet tanto no celular quanto no computador! 🚀

---

## Passo 4 — Como Editar ou Atualizar um Arquivo Depois (Ex.: Colocar a Chave da API)

Precisou colocar ou trocar a chave da API em `config.js` ou corrigir algum texto depois que o site já está no ar? É super rápido:

**Para editar texto direto no GitHub:**
1. Abra seu repositório no GitHub e clique em cima do arquivo (por exemplo, **`config.js`**).
2. Clique no **ícone de lápis ✏️** (*Edit this file*) no canto superior direito do código.
3. Faça a alteração desejada (ex.: cole sua chave da RAWG entre as aspas).
4. Clique no botão verde **"Commit changes..."** no canto superior direito e confirme em **"Commit changes"**.
5. Espere 1 minutinho e atualize o site no navegador com `Ctrl + F5`!

**Para substituir arquivos do computador:**
1. Basta ir novamente em **Add file → Upload files**, arrastar o arquivo atualizado com o mesmo nome e clicar em **Commit changes** — o GitHub substitui o antigo automaticamente!

---

## 💡 Dica Extra para a Feira de Ciências!
Depois que o link `https://seu-usuario.github.io/ottolegal/` estiver no ar, você pode gerar um **QR Code gratuito** desse link (no próprio navegador Google Chrome: clique com o botão direito na página aberta do site → *"Criar código QR para esta página"*), imprimir e deixar na bancada da feira para os visitantes abrirem o site direto no celular deles!

---

## Solução Rápida caso Algo Dê Errado

- **Apareceu "404 There isn't a GitHub Pages site here"**:
  1. Se você acabou de clicar em *Save*, espere mais 2 minutos e aperte `Ctrl + F5`.
  2. Confira na página inicial do seu repositório se o arquivo **`index.html`** (com letra minúscula) está visível logo de cara, e não preso dentro de uma pasta `ottolegal/`.
- **Não consigo selecionar Public / Pages bloqueado**:
  - Verifique se você confirmou o e-mail da sua conta nova do GitHub (Passo 0).
- **Mudei um arquivo mas o site ainda mostra a versão antiga**:
  - O navegador guarda cache por alguns minutos. Aperte **`Ctrl + Shift + R`** (no computador) ou abra em uma aba anônima no celular para ver a atualização na hora!
