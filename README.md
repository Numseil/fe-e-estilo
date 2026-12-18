# Fé e Estilo ✂️ Site Institucional

Site institucional estático do cabeleireiro masculino **Fé e Estilo**, criado em **HTML5, CSS3 e JavaScript puro** (Vanilla JS), sem frameworks, bancos de dados ou servidores próprios. Funciona como aplicação totalmente estática — ideal para hospedagem gratuita no **GitHub Pages**.

> Conteúdo do site pronto para receber as fotografias oficiais: todas as áreas de foto são **espaços reservados** elegantes (nada de imagens fictícias apresentadas como trabalhos reais). O mesmo vale para valores, telefone e horários — nada foi inventado.

---

## 📁 Estrutura de pastas

```text
fe-e-estilo/
├── index.html          → estrutura da página (todo o conteúdo textual)
├── css/
│   └── style.css       → identidade visual, layout e animações (variáveis no topo)
├── js/
│   └── script.js       → menu mobile, galeria, WhatsApp, ano automático etc.
├── assets/
│   ├── images/         → 👉 coloque aqui as fotografias oficiais (JPG/WebP/PNG)
│   │   └── .gitkeep    → apenas para manter a pasta vazia visível no Git
│   └── icons/          → favicon e biblioteca de ícones SVG reutilizáveis
│       ├── favicon.svg · favicon.png · apple-touch-icon.png
│       └── icone-camera.svg · icone-corte.svg · icone-barba.svg
│           icone-localizacao.svg · icone-instagram.svg · icone-whatsapp.svg
└── README.md           → este arquivo
```

As três camadas ficam separadas de propósito: muda-se o conteúdo no `index.html`, a aparência no `css/style.css` e o comportamento no `js/script.js`.

---

## 🖥️ Como visualizar e editar localmente

1. Faça uma cópia da pasta `fe-e-estilo` para o seu computador;
2. Dê duplo-clique no arquivo `index.html` — o site abre no navegador;
3. Para editar, use qualquer editor de texto (recomendado: [VS Code](https://code.visualstudio.com/) ou Sublime Text): clique com o botão direito em `index.html` → **Abrir com** → seu editor.

Sugestão útil para edição: abrir a pasta inteira no VS Code e usar **Live Server** (extensão gratuita) para ver as mudanças em tempo real.

Não é necessário instalar Node.js, npm ou qualquer outro programa — é tudo estático.

---

## 🎨 Identidade visual e onde mexer

| Elemento | Onde alterar |
|---|---|
| Cores da marca | `css/style.css` → bloco `:root` (`--cor-grafite`, `--cor-gelo`, `--cor-bege`, `--cor-cinza`) |
| Tipografia | `<link>` do Google Fonts no `<head>` do `index.html` (Playfair Display = títulos; DM Sans = textos/menus) |
| Espaçamento / cantos | mesmas variáveis: `--radius-suave`, `--radius-medio` |
| Animação suave por rolagem | classe `.reveal` (CSS) ativada pelo `script.js` |

Contrastes já foram ajustados para legibilidade (texto principal grafite sobre branco gelo). Se trocar as cores, mantenha sempre um contraste forte entre fundo e texto.

---

## 🌄 Seções do site

- **Cabeçalho fixo** — logotipo tipográfico + menu (Início, Sobre, Serviços, Galeria, Localização, Contato); vira menu “hambúrguer” no celular;
- **Hero** — título “Seu estilo. Sua identidade.” + chamada e espaço para foto principal vertical;
- **Sobre** — texto institucional + foto do profissional/ambiente;
- **Serviços** — cartões “Cortes masculinos” e “Barba”, cada um com foto, descrição e selo *Valor sob consulta* (sem valores inventados);
- **Galeria** — grade preparada com **8 espaços reservados**; quando houver fotos, clicar amplia (com setas e ESC no teclado);
- **Localização** — endereço + mapa do Google Maps embutido + botão *Abrir no Google Maps*;
- **Contato** — CTA “Seu próximo visual começa aqui.”, botão do Instagram e botão de WhatsApp preparado para ser ativado depois;
- **Rodapé** — nome, endereço, Instagram, aviso de direitos reservados e **ano atualizado automaticamente** pelo JavaScript.

---

## 📸 COMO ADICIONAR AS FOTOGRAFIAS (passo a passo)

### Regras gerais
- Salve as fotos na pasta **`assets/images/`**;
- Formatos recomendados: **.webp** (mais leve) ou **.jpg**;
- Prefira exportar com qualidade 75–85 e comprimidas (ideal: menos de ~250 KB cada). Ferramentas gratuitas: [Squoosh](https://squoosh.app/) e [TinyPNG](https://tinypng.com/);
- Use **apenas fotografias dos trabalhos e do estabelecimento** — nada de imagens de banco de fotos apresentadas como se fossem do salão;
- Sempre preencha o texto alternativo (`alt`) descrevendo a imagem de forma honesta.

### Tamanhos sugeridos (proporção exata que cada área usa)

| Área da página | Proporção | Sugestão de exportação |
|---|---|---|
| Foto principal (hero) | 4:5 (vertical) | 1200 × 1500 px |
| Foto do profissional/ambiente (Sobre) | 4:5 (vertical) | 1000 × 1250 px |
| Fotos dos serviços (corte / barba) | 3:2 (horizontal) | 1200 × 800 px |
| Fotos da galeria | 1:1 (quadrada) | 1000 × 1000 px |

As fotos serão cortadas automaticamente (`object-fit: cover`), então não precisa redimensionar manualmente dentro dessas proporções exatas — mas aproximar ajuda a evitar cortes indesejados.

### 1) Foto principal (hero)

No `index.html`, encontre o comentário **“COMO ADICIONAR A FOTO PRINCIPAL”** (dentro da seção `#inicio`). Substitua todo o bloco `<div class="ph ph--hero" ...>...</div>` por:

```html
<img src="assets/images/foto-principal.webp"
     alt="Corte masculino feito com máquina no Fé e Estilo"
     class="slot-img slot-img--hero" loading="eager">
```

### 2) Foto do profissional ou do ambiente (Sobre)

Encontre o comentário **“FOTO DO PROFISSIONAL”** na seção `#sobre` e substitua o bloco `<div class="ph ph--retrato" ...>...</div>` por:

```html
<img src="assets/images/profissional.webp"
     alt="Atendimento no estúdio Fé e Estilo"
     class="slot-img slot-img--retrato" loading="lazy">
```

### 3) Fotos dos serviços (Cortes masculinos / Barba)

Dentro de cada cartão de serviço, substitua o bloco `<div class="ph ph--servico" ...>...</div>` por:

```html
<img src="assets/images/corte.webp"
     alt="Detalhe do acabamento de um corte masculino"
     class="servico-card__img" loading="lazy">
```

*(para o cartão de barba, use `barba.webp` e ajuste o `alt`)*

### 4) Fotografias da galeria

Encontre o bloco `<div class="galeria__grid">` na seção `#galeria`. Cada espaço reservado atual tem esta cara:

```html
<!-- Espaço 01 -->
<figure class="galeria__item">
  <div class="ph ph--galeria" role="img" aria-label="Espaço reservado...">…</div>
</figure>
```

Substitua-o por uma figura com imagem:

```html
<figure class="galeria__item">
  <img src="assets/images/trabalho-01.webp"
       alt="Corte masculino com degradê nas laterais"
       loading="lazy">
</figure>
```

✅ Ao colocar **qualquer quantidade** de figuras assim, tudo funciona sozinho: a grade se ajusta e o clique passa a **ampliar a foto** (setas ←→ e ESC também funcionam). Os espaços não usados podem ficar reservados como estão.

⚠️ Não apague as classes `slot-img`, `servico-card__img` nem a estrutura dos `<figure>` — são elas que controlam tamanho, recorte e a ampliação automática.

### 5) Imagem de compartilhamento (og:image — opcional, para SEO)

Quando tiver uma foto bonita ou um card da marca, crie uma versão **1200 × 630 px** e salve como `assets/images/compartilhamento.webp`. Depois adicione estas linhas no `<head>` do `index.html`:

```html
<meta property="og:image" content="assets/images/compartilhamento.webp">
<meta name="twitter:image" content="assets/images/compartilhamento.webp">
```

---

## 📍 COMO MODIFICAR ENDEREÇO E CONTATOS

Tudo que você precisa buscar e trocar (use Ctrl+F / Cmd+F no editor):

| O que mudar | Busque por | Onde aparece |
|---|---|---|
| Endereço | `Miguel Prisco` | Seção **Localização** e **rodapé** |
| Instagram | `instagram.com/pietro_pavarini` | Botão do contato e rodapé |
| Número de WhatsApp | `whatsappNumero:` | Arquivo **`js/script.js`** (linha da configuração) |
| Mensagem automática do WhatsApp | `whatsappMensagem:` | Arquivo **`js/script.js`** |

### Ativando o botão de WhatsApp

Abra `js/script.js` e localize este trecho (bem no começo do arquivo):

```js
var SITE_CONFIG = {
  instagramUrl: "https://www.instagram.com/pietro_pavarini/",
  whatsappNumero: "",            // ← escreva o número aqui
  whatsappMensagem: "Olá! Vim pelo site do Fé e Estilo."
};
```

Digite o número com código do país + DDD, somente dígitos — por exemplo: `"5511999999999"`.

Pronto: ao salvar, o botão **“Falar no WhatsApp”** fica ativo e abre a conversa já com a mensagem padrão digitada. Enquanto o número estiver vazio, o botão aparece discretamente marcado como “em preparação” e nenhum visitante consegue clicar nele sem ver um recado educado. Nada é inventado.

📝 **Importante:** por escolha de projeto, **não existe telefone nem horário de funcionamento exibidos no site** (só o que for informado pelo proprietário pode entrar ali). Se quiser incluir depois, edite os blocos das seções de Localização/Contato.

### Rodapé e ano

O ano no rodapé é atualizado automaticamente todo dia 1º de janeiro pelo JavaScript — não precisa editar nada.

---

## ☁️ COMO PUBLICAR NO GITHUB PAGES (gratuito, passo a passo)

Você só precisa de uma conta gratuita no [GitHub](https://github.com/). Escolha **um** dos caminhos abaixo.

### Opção A — Publicar arrastando os arquivos (mais fácil)

1. Crie sua conta no GitHub e faça login;
2. No topo direito, clique no **“+” → New repository** (Novo repositório);
3. Nomeie como quiser (ex.: `fe-e-estilo`) e marque como **Public**. Clique em **Create repository**;
4. Na tela do repositório, clique em **“uploading an existing file”** (ou arraste os arquivos para a área indicada);
5. Arraste **o conteúdo da pasta** `fe-e-estilo` — atenção: envie `index.html`, `css`, `js`, `assets` e `README.md` **direto na raiz do repositório** (não enviei a pasta `fe-e-estilo` inteira por cima, senão o site vai parar num caminho extra);
6. Clique em **Commit changes**;
7. No menu do repositório, abra **Settings → Pages**;
8. Em **Source**, escolha **Deploy from branch**; em **Branch**, selecione **main** e a pasta **`/ (root)`**; clique em **Save**;
9. Aguarde alguns minutos. O endereço será publicado neste formato:

   ```
   https://SEU-USUARIO.github.io/fe-e-estilo/
   ```

   *(se o repositório tiver exatamente o nome `SEU-USUARIO.github.io`, o site abre direto no domínio principal, sem o nome do repo).*

10. Ainda em Settings → Pages, ative **Enforce HTTPS** quando a opção estiver disponível — o certificado SSL é gratuito e automático.

### Opção B — Publicar pelo Git (terminal)

```bash
cd fe-e-estilo
git init
git add .
git commit -m "Site Fé e Estilo"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/fe-e-estilo.git
git push -u origin main
```

Depois, faça os passos 7 a 10 da opção A (Settings → Pages).

### Atualizando o site depois

Basta subir novamente os arquivos alterados (arrastando pela interface do GitHub ou fazendo `git commit` + `git push`). As mudanças aparecem em poucos minutos.

### 💡 Dicas de solução de problemas

- **Página em branco:** confira se o `index.html` está na **raiz** do repositório (não dentro de outra pasta) e se os nomes de pastas estão em minúsculas (`css`, `js`, `assets`);
- **Alterações não aparecem:** limpe o cache do navegador com **Ctrl+F5** (ou aba anônima). O GitHub Pages também leva alguns minutos para republicar;
- **Foto quebrada:** confirme o nome exato do arquivo — servidores Linux diferenciam maiúsculas/minúsculas (`Corte.JPG` ≠ `corte.jpg`);
- **URL do repositório diferente:** atualize o campo `<link rel="canonical">` e as metas `og:url` / twitter no `<head>`.

---

## 🔒 Checklist antes de divulgar

- [ ] Todas as fotografias oficiais adicionadas (hero, sobre, serviços, galeria)?
- [ ] Número do WhatsApp configurado no `js/script.js`?
- [ ] Instagram conferido (botão do contato + rodapé)?
- [ ] Endereço corretos (localização + rodapé)?
- [ ] Valores incluídos apenas se definidos pelo proprietário?
- [ ] URL publicada atualizada nos campos `canonical` e `og:url`?
- [ ] Site aberto no celular para conferir o menu e o mapa?

---

## ⚖️ Créditos e licenças

- **Fontes** — Playfair Display e DM Sans via Google Fonts (licença SIL Open Font License);
- **Ícones** — desenhos vetoriais simples em SVG, criados para este projeto e guardados em `assets/icons/` para reuso (podem ser editados livremente);
- **Mapa** — Google Maps Embed (gratuito, sem chave de API);
- **Hospedagem** — GitHub Pages (plano gratuito);
- **Sem recursos pagos**: nenhuma API paga, assinatura ou dependência externa além das fontes.

---

Feito para ser simples: se algo der errado ou você quiser acrescentar uma novidade (novos serviços, depoimentos, agendamento online), basta pedir apoio e ajustar estes mesmos arquivos.
