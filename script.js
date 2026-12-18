/* =====================================================================
   FÉ E ESTILO — Interações do site (JavaScript puro, sem dependências)
   =====================================================================
   ÍNDICE
   1. Configurações (Instagram / WhatsApp)
   2. Ano automático no rodapé
   3. Menu responsivo (mobile)
   4. Cabeçalho ao rolar
   5. Animação suave na rolagem (reveal)
   6. Destaque do link ativo no menu
   7. Rolagem suave entre seções
   8. Botão "voltar ao topo"
   9. Galeria: ampliação de fotos + recados de espaços reservados
   10. Recado na tela (toast)
   ===================================================================== */

(function () {
  "use strict";

  /* -----------------------------------------------------------------
     1. CONFIGURAÇÕES
     ▸ WHATSAPP: informe o número no campo abaixo para ATIVAR o botão.
       Formato esperado: código do país + DDD + número, somente dígitos.
       Exemplo:  "5511999999999"
       Enquanto estiver vazio, o botão permanece marcado como
       "em preparação" e informa o visitante com delicadeza.
     ----------------------------------------------------------------- */
  var SITE_CONFIG = {
    instagramUrl: "https://www.instagram.com/pietro_pavarini/",
    whatsappNumero: "",            // ← coloque o número aqui (ex.: "5511999999999")
    whatsappMensagem: "Olá! Vim pelo site do Fé e Estilo."
  };

  /* Helpers rápidos */
  function el(sel, contexto) { return (contexto || document).querySelector(sel); }
  function els(sel, contexto) { return Array.prototype.slice.call((contexto || document).querySelectorAll(sel)); }
  function reduzMovimento() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  /* Rodapé com o ano atualizado automaticamente */
  function configurarAno() {
    var ano = el("#ano");
    if (ano) { ano.textContent = new Date().getFullYear(); }
  }

  /* Botão de WhatsApp: ativa apenas quando houver número configurado */
  function prepararWhatsApp() {
    var botao = el("#btn-whatsapp");
    var aviso = el("#aviso-whatsapp");
    if (!botao) { return; }

    var numero = String(SITE_CONFIG.whatsappNumero || "").replace(/\D/g, "");
    var temNumeroValido = /^55\d{10,11}$/.test(numero);

    if (temNumeroValido) {
      var msg = encodeURIComponent(SITE_CONFIG.whatsappMensagem || "");
      botao.href = "https://wa.me/" + numero + (msg ? "?text=" + msg : "");
      botao.classList.remove("btn--desativado");
      botao.removeAttribute("aria-disabled");
      botao.title = "Falar no WhatsApp";
      if (aviso) { aviso.hidden = true; }
    } else {
      /* Canal ainda não configurado — estado educado para o visitante */
      botao.classList.add("btn--desativado");
      botao.setAttribute("aria-disabled", "true");
      botao.title = "Canal em preparação";
      if (aviso) { aviso.hidden = false; }
      botao.addEventListener("click", function (evento) {
        evento.preventDefault();
        mostrarRecado("Estamos preparando o atendimento pelo WhatsApp. Por enquanto, fale conosco pelo Instagram.");
      });
    }
  }

  /* Menu responsivo (apenas telas pequenas; no desktop fica sempre aberto) */
  function iniciarMenuMobile() {
    var botao = el("#btn-menu");
    var nav = botao ? botao.closest(".nav") : null;
    if (!botao || !nav) { return; }

    function abrir() {
      nav.classList.add("aberto");
      botao.setAttribute("aria-expanded", "true");
      document.body.classList.add("sem-rolagem");
    }
    function fechar() {
      nav.classList.remove("aberto");
      botao.setAttribute("aria-expanded", "false");
      document.body.classList.remove("sem-rolagem");
    }

    botao.addEventListener("click", function () {
      var aberto = botao.getAttribute("aria-expanded") === "true";
      aberto ? fechar() : abrir();
    });

    /* Fecha ao clicar em um link do menu */
    els(".nav__lista a", nav).forEach(function (link) {
      link.addEventListener("click", fechar);
    });

    /* Fecha ao pressionar ESC */
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && botao.getAttribute("aria-expanded") === "true") {
        fechar();
        botao.focus();
      }
    });

    /* Fecha ao clicar fora do menu */
    document.addEventListener("click", function (e) {
      if (botao.getAttribute("aria-expanded") !== "true") { return; }
      if (nav.contains(e.target) || botao.contains(e.target)) { return; }
      fechar();
    });
  }

  /* Sombra leve no cabeçalho após rolar um pouco */
  function iniciarCabecalho() {
    var cabecalho = el(".cabecalho");
    if (!cabecalho) { return; }
    function aoRolar() {
      cabecalho.classList.toggle("cabecalho--scrolled", window.scrollY > 8);
    }
    window.addEventListener("scroll", aoRolar, { passive: true });
    aoRolar();
  }

  /* Animações discretas conforme os elementos entram na tela */
  function iniciarRevelacao() {
    var itens = els(".reveal");

    /* Sem animação para quem prefere movimento reduzido */
    if (reduzMovimento() || !("IntersectionObserver" in window)) {
      itens.forEach(function (item) { item.classList.add("visivel"); });
      return;
    }

    /* Pequeno escalonamento por seção para um ritmo elegante */
    els("section").forEach(function (secao) {
      els(".reveal", secao).forEach(function (item, indice) {
        item.style.setProperty("--atraso", Math.min(indice * 70, 350) + "ms");
      });
    });

    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visivel");
          observador.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    itens.forEach(function (item) { observador.observe(item); });
  }

  /* Destaca no menu a seção atualmente visível */
  function iniciarNavegacaoAtiva() {
    var links = els(".nav__lista a");
    var secoes = links.map(function (link) {
      return el(link.getAttribute("href"));
    }).filter(Boolean);

    function atualizar() {
      var pos = window.scrollY + window.innerHeight * 0.35;
      var atual = null;
      secoes.forEach(function (secao) {
        if (secao.offsetTop <= pos) { atual = secao; }
      });
      /* Garante o último item em trechos finais da página */
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 4) {
        atual = secoes[secoes.length - 1];
      }
      links.forEach(function (link) { link.removeAttribute("aria-current"); });
      if (atual) {
        var ativo = links.filter(function (l) { return l.getAttribute("href") === "#" + atual.id; })[0];
        if (ativo) { ativo.setAttribute("aria-current", "page"); }
      }
    }

    window.addEventListener("scroll", atualizar, { passive: true });
    window.addEventListener("resize", atualizar);
    atualizar();
  }

  /* Rolagem suave ao clicar em links internos (fallback para navegadores antigos) */
  function iniciarRolagemSuave() {
    els('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function (e) {
        var destino = el(link.getAttribute("href"));
        if (!destino) { return; }
        e.preventDefault();
        destino.scrollIntoView({
          behavior: reduzMovimento() ? "auto" : "smooth",
          block: "start"
        });
        try {
          history.replaceState(null, "", link.getAttribute("href"));
        } catch (e) { /* ignora ambientes que restringem o histórico */ }
      });
    });
  }

  /* Botão flutuante "voltar ao topo" */
  function iniciarBotaoTopo() {
    var botao = el("#btn-topo");
    if (!botao) { return; }

    function aoRolar() {
      botao.classList.toggle("visivel", window.scrollY > 400);
    }
    window.addEventListener("scroll", aoRolar, { passive: true });
    aoRolar();

    botao.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduzMovimento() ? "auto" : "smooth" });
    });
  }

  /* Galeria: amplia as fotos e avisa sobre espaços reservados */
  function iniciarGaleria() {
    var figuras = els(".galeria__item");
    var lightbox = el("#lightbox");
    if (!lightbox) { return; }

    var imagemEl = el("#lb-imagem");
    var atualEl = el("#lb-atual");
    var totalEl = el("#lb-total");
    var ultimoFoco = null;
    var slides = [];
    var indiceAtual = 0;

    function estaAberto() { return lightbox.classList.contains("aberta"); }

    figuras.forEach(function (figura, i) {
      figura.addEventListener("click", function () {
        /* Reúne as imagens existentes no momento do clique */
        slides = figuras.filter(function (f) { return f.querySelector("img"); });
        var temImg = figura.querySelector("img");

        if (!temImg) {
          mostrarRecado("Esta foto será adicionada em breve. Obrigado pela paciência!");
          return;
        }
        var idx = slides.indexOf(figura);
        if (idx === -1) { idx = 0; }
        abrir(idx);
      });
    });

    function abrir(indice) {
      if (!slides.length) { return; }
      indiceAtual = indice;
      var img = slides[indice].querySelector("img");
      imagemEl.src = img.currentSrc || img.src;
      imagemEl.alt = img.alt || "Fotografia do Fé e Estilo";
      atualizarContador();
      ultimoFoco = document.activeElement;
      lightbox.classList.add("aberta");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("sem-rolagem");
      el("#lb-fechar").focus();
    }

    function fechar() {
      if (!estaAberto()) { return; }
      lightbox.classList.remove("aberta");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("sem-rolagem");
      if (ultimoFoco && typeof ultimoFoco.focus === "function") { ultimoFoco.focus(); }
    }

    function mover(passo) {
      if (!slides.length) { return; }
      indiceAtual = (indiceAtual + passo + slides.length) % slides.length;
      var img = slides[indiceAtual].querySelector("img");
      imagemEl.src = img.currentSrc || img.src;
      imagemEl.alt = img.alt || "Fotografia do Fé e Estilo";
      atualizarContador();
      if (imagemEl.animate && !reduzMovimento()) {
        imagemEl.animate([{ opacity: 0.35 }, { opacity: 1 }], { duration: 280 });
      }
    }

    function atualizarContador() {
      atualEl.textContent = String(indiceAtual + 1).padStart(2, "0");
      totalEl.textContent = String(slides.length).padStart(2, "0");
    }

    el("#lb-fechar").addEventListener("click", fechar);
    el("#lb-anterior").addEventListener("click", function () { mover(-1); });
    el("#lb-proximo").addEventListener("click", function () { mover(1); });

    /* Clicar fora da imagem fecha o ampliador */
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) { fechar(); }
    });

    /* Teclado: ESC fecha, setas navegam, TAB circula entre os controles */
    document.addEventListener("keydown", function (e) {
      if (!estaAberto()) { return; }
      if (e.key === "Escape") { fechar(); return; }
      if (e.key === "ArrowLeft") { mover(-1); return; }
      if (e.key === "ArrowRight") { mover(1); return; }
      if (e.key === "Tab") {
        var focaveis = els("button", lightbox);
        if (!focaveis.length) { return; }
        var primeiro = focaveis[0];
        var ultimo = focaveis[focaveis.length - 1];
        if (e.shiftKey && document.activeElement === primeiro) {
          e.preventDefault(); ultimo.focus();
        } else if (!e.shiftKey && document.activeElement === ultimo) {
          e.preventDefault(); primeiro.focus();
        }
      }
    });
  }

  /* Recado discreto na parte inferior da tela */
  var timerRecado = null;
  function mostrarRecado(mensagem, duracao) {
    var caixa = el("#toast");
    if (!caixa) { return; }
    caixa.textContent = mensagem;
    caixa.classList.add("visivel");
    if (timerRecado) { clearTimeout(timerRecado); }
    timerRecado = setTimeout(function () {
      caixa.classList.remove("visivel");
    }, duracao || 2800);
  }

  /* Dispara tudo quando o DOM estiver pronto */
  function iniciar() {
    configurarAno();
    prepararWhatsApp();
    iniciarMenuMobile();
    iniciarCabecalho();
    iniciarRevelacao();
    iniciarNavegacaoAtiva();
    iniciarRolagemSuave();
    iniciarBotaoTopo();
    iniciarGaleria();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
