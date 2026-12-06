// Muse-te-explica — landing page
// Só JavaScript simples: FAQ expansível + gerador de prompt. Sem bibliotecas externas.

(function () {
  "use strict";

  /* ---------- FAQ expansível ---------- */
  var perguntas = document.querySelectorAll(".faq-pergunta");
  perguntas.forEach(function (botao) {
    botao.addEventListener("click", function () {
      var item = botao.closest(".faq-item");
      var resposta = item.querySelector(".faq-resposta");
      var aberto = item.classList.toggle("aberto");
      resposta.hidden = !aberto;
      botao.setAttribute("aria-expanded", aberto ? "true" : "false");
    });
  });

  /* ---------- Gerador de prompt ---------- */
  var modelos = {
    "entender": function (t) {
      return "Explique " + t + " em linguagem simples, como se eu tivesse 10 anos. Use exemplos do dia a dia, organize em 3 partes curtas e termine com 1 pergunta para eu testar se entendi.";
    },
    "resumir": function (t) {
      return "Resuma " + t + " em linguagem simples, com os 5 pontos mais importantes, cada um em 1 frase. Depois, me diga o que eu deveria aprender primeiro.";
    },
    "criar-post": function (t) {
      return "Crie um post curto e simples sobre " + t + " para iniciantes, com um exemplo prático do dia a dia e uma pergunta no final para gerar comentários.";
    },
    "estudar": function (t) {
      return "Monte um plano de estudos de 7 dias sobre " + t + " para um iniciante, com 1 tarefa de 20 minutos por dia e um jeito simples de testar se eu aprendi.";
    }
  };

  var campoAssunto = document.getElementById("assunto");
  var campoObjetivo = document.getElementById("objetivo");
  var botaoGerar = document.getElementById("gerar");
  var saida = document.getElementById("saida");
  var promptEl = document.getElementById("prompt");
  var botaoCopiar = document.getElementById("copiar");
  var avisoCopiado = document.getElementById("copiado");

  botaoGerar.addEventListener("click", function () {
    var assunto = campoAssunto.value.trim();
    if (!assunto) {
      campoAssunto.focus();
      campoAssunto.placeholder = "Digite um assunto primeiro 🙂";
      return;
    }
    var gerar = modelos[campoObjetivo.value] || modelos.entender;
    promptEl.textContent = gerar(assunto);
    saida.hidden = false;
    avisoCopiado.hidden = true;
    saida.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  botaoCopiar.addEventListener("click", function () {
    var texto = promptEl.textContent;
    function mostrarAviso() {
      avisoCopiado.hidden = false;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(texto).then(mostrarAviso, function () {
        copiarFallback(texto);
        mostrarAviso();
      });
    } else {
      copiarFallback(texto);
      mostrarAviso();
    }
  });

  function copiarFallback(texto) {
    var area = document.createElement("textarea");
    area.value = texto;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try { document.execCommand("copy"); } catch (e) { /* sem suporte */ }
    document.body.removeChild(area);
  }
})();
