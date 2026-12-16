/* Aviso de cookies das páginas de anúncio (lp-divorcio-01, lp-exoneracao-01 e
   lp-busca-apreensao-01). Prévia aprovada pelo Vitor em 16/12/2026.

   - Sem o aceite, a tag do Google não é carregada (modo de consentimento básico).
   - Com o aceite, só o Google Ads mede. Google Analytics e personalização de
     anúncios (remarketing) ficam desligados.
   - A página recebe a escolha pelo evento "ssb:cookies", com detail.aceito.
     O botão do WhatsApp não depende deste arquivo.
   - O que está escrito aqui precisa bater com a Política de Privacidade,
     seção "Cookies e anúncios".

   Uso, no <head>: <script src="/aviso-cookies.js" data-tema="claro|escuro" defer></script>
   No rodapé: um link com o atributo data-cookies-preferencias reabre o aviso. */
(function () {
  "use strict";
  var ADS = "AW-18376309799";
  var ANALYTICS = "G-H1T01LZKHS"; /* a tag do Ads liga este Analytics junto */
  var CHAVE = "ssb_cookies";
  var VALIDADE = 183 * 24 * 60 * 60 * 1000; /* seis meses */
  var POLITICA = "/politica-de-privacidade/";

  var script = document.currentScript;
  var escuro = !!script && script.getAttribute("data-tema") === "escuro";
  var aceito = null; /* null = sem resposta */
  var ligado = false;

  /* ---------- escolha guardada ---------- */
  function le() {
    try {
      var g = JSON.parse(localStorage.getItem(CHAVE));
      var idade = Date.now() - Date.parse(g.em);
      return typeof g.aceito === "boolean" && idade >= 0 && idade < VALIDADE ? g.aceito : null;
    } catch { return null; }
  }
  function grava(v) {
    try { localStorage.setItem(CHAVE, JSON.stringify({ aceito: v, em: new Date().toISOString() })); } catch {}
  }
  function avisaPagina() {
    document.dispatchEvent(new CustomEvent("ssb:cookies", { detail: { aceito: aceito === true } }));
  }

  /* ---------- Google ---------- */
  function apagaCookies(padrao) {
    var partes = location.hostname.split(".");
    document.cookie.split(";").forEach(function (c) {
      var nome = c.split("=")[0].trim();
      if (!padrao.test(nome)) return;
      var fim = nome + "=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
      document.cookie = fim;
      for (var i = 0; i < partes.length - 1; i++) document.cookie = fim + "; domain=." + partes.slice(i).join(".");
    });
  }
  function ligaGoogle() {
    if (ligado) return;
    ligado = true;
    window["ga-disable-" + ANALYTICS] = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied" });
    window.gtag("consent", "update", { ad_storage: "granted", ad_user_data: "granted" });
    window.gtag("js", new Date());
    window.gtag("config", ADS, { allow_ad_personalization_signals: false });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + ADS;
    document.head.appendChild(s);
  }
  function aplica() {
    if (aceito) {
      apagaCookies(/^_ga/); /* restos do Analytics, de antes do aviso */
      ligaGoogle();
    } else {
      apagaCookies(/^_(gcl|ga)/);
      try { localStorage.removeItem("_gcl_ls"); } catch {}
    }
    avisaPagina();
  }

  /* ---------- aviso ---------- */
  var cor = escuro
    ? { fundo: "#252E3D", texto: "#F7F4EF", suave: "#B4B6B9", borda: "rgba(184,164,125,.42)", link: "#B8A47D", sobre: "rgba(184,164,125,.16)" }
    : { fundo: "#FFFDF9", texto: "#1E2022", suave: "#4A4A46", borda: "#A8987A", link: "#7E663A", sobre: "rgba(184,164,125,.18)" };
  var css = document.createElement("style");
  css.textContent = [
    ".ck{--ck-base:0px;position:fixed;z-index:45;right:1.4rem;bottom:calc(2.2rem + var(--ck-fab,3.6rem));width:25rem;max-height:calc(100vh - var(--ck-base) - 5.5rem);overflow:auto;padding:.95rem 1.1rem 1rem;border:1px solid " + cor.borda + ";border-radius:18px;background:" + cor.fundo + ";color:" + cor.texto + ";font-family:var(--body);font-size:.9rem;line-height:1.5;box-shadow:0 18px 44px rgba(0,0,0,.28)}",
    ".ck[hidden],.ck-d[hidden]{display:none}",
    ".ck p{margin:0}",
    ".ck-l{white-space:nowrap}",
    ".ck-l a,.ck-l button{font:inherit;color:" + cor.link + ";background:none;border:0;padding:.2rem 0;cursor:pointer;text-decoration:underline;text-underline-offset:3px}",
    ".ck-l a{margin-left:.8rem}",
    ".ck-b{display:grid;grid-template-columns:1fr 1fr;gap:.6rem;margin-top:.7rem}",
    ".ck-b button{font:inherit;font-weight:600;color:" + cor.texto + ";background:transparent;border:1px solid " + cor.borda + ";border-radius:999px;min-height:2.75rem;padding:0 1.2rem;cursor:pointer}",
    ".ck-b button:hover{background:" + cor.sobre + "}",
    ".ck-d{margin-top:.7rem;padding-top:.7rem;border-top:1px solid " + cor.borda + ";font-size:.84rem;color:" + cor.suave + "}",
    ".ck-d b{font-weight:600;color:" + cor.texto + "}",
    ".ck-d p+p{margin-top:.5rem}",
    /* ao lado do botão flutuante, quando há largura */
    "@media(min-width:72rem){.ck{right:calc(2.4rem + var(--ck-fabw,13rem));bottom:1.4rem}}",
    /* no celular, acima da barra do WhatsApp, que fica visível com o aviso aberto */
    "@media(max-width:56rem){.ck{left:.75rem;right:.75rem;width:auto;bottom:calc(.75rem + var(--ck-base));padding:.9rem 1rem 1rem}.ck-aberto .barra{transform:none}}"
  ].join("");
  document.head.appendChild(css);

  var el = document.createElement("section");
  el.className = "ck";
  el.hidden = true;
  el.tabIndex = -1;
  el.setAttribute("aria-label", "Aviso de cookies");
  el.innerHTML =
    '<p>Usamos cookies do Google para medir o resultado dos nossos anúncios. Eles só são ativados com o seu aceite. ' +
    '<span class="ck-l"><button type="button" data-ck="detalhes" aria-expanded="false" aria-controls="ck-detalhes">Detalhes</button>' +
    '<a href="' + POLITICA + '" target="_blank" rel="noopener">Política de Privacidade</a></span></p>' +
    '<div class="ck-b"><button type="button" data-ck="recusar">Recusar</button><button type="button" data-ck="aceitar">Aceitar</button></div>' +
    '<div class="ck-d" id="ck-detalhes" hidden>' +
    '<p><b>Do próprio site: sempre ativos</b><br>Guardam a sua resposta a este aviso, o número do atendimento e a campanha de origem.</p>' +
    '<p><b>Anúncios: só com o seu aceite</b><br>O Google Ads identifica a visita que veio de um anúncio e o clique no WhatsApp. Os cookies gravados por este site duram até 90 dias. O Google também trata esses dados fora do Brasil.</p>' +
    "</div>";
  document.body.appendChild(el);

  var detalhes = el.querySelector("#ck-detalhes");
  var botaoDetalhes = el.querySelector('[data-ck="detalhes"]');
  var barra = document.querySelector(".sticky, .barra");
  var flutuante = document.querySelector(".fab");

  function posiciona() {
    el.style.setProperty("--ck-base", (barra ? barra.offsetHeight : 0) + "px"); /* 0 quando a barra está oculta */
    if (flutuante && flutuante.offsetHeight) {
      el.style.setProperty("--ck-fab", flutuante.offsetHeight + "px");
      el.style.setProperty("--ck-fabw", flutuante.offsetWidth + "px");
    }
  }
  function abreDetalhes(v) {
    detalhes.hidden = !v;
    botaoDetalhes.setAttribute("aria-expanded", String(v));
    botaoDetalhes.textContent = v ? "Ocultar detalhes" : "Detalhes";
  }
  function mostra(v) {
    el.hidden = !v;
    document.documentElement.classList.toggle("ck-aberto", v);
    abreDetalhes(false);
    if (v) posiciona();
  }
  function escolhe(v) {
    var retirou = ligado && !v;
    aceito = v;
    grava(v);
    mostra(false);
    aplica();
    if (retirou) location.reload(); /* tira da página a tag que já estava carregada */
  }

  el.addEventListener("click", function (e) {
    var b = e.target.closest("[data-ck]");
    if (!b) return;
    var acao = b.getAttribute("data-ck");
    if (acao === "detalhes") abreDetalhes(detalhes.hidden);
    else escolhe(acao === "aceitar");
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest("[data-cookies-preferencias]")) return;
    e.preventDefault();
    mostra(true);
    el.focus({ preventScroll: true });
  });
  window.addEventListener("resize", posiciona);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(posiciona);

  aceito = le();
  aplica();
  mostra(aceito === null);
})();
