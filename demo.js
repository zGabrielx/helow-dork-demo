"use strict";
const cenarios = [
  {nome:"Loja Aurora", grupo:"confirmado", estado:"Confirmado", conclusao:"O exemplo declara uma integração com o provedor fictício Aurora Pay.", evidencia:"No cenário de teste, o campo provedor tem o valor Aurora Pay."},
  {nome:"Instituto Horizonte", grupo:"inconclusivo", estado:"Formulário externo", conclusao:"A página de exemplo informa quem hospeda o formulário.", evidencia:"O registro descreve a plataforma do formulário e deixa o processador em branco."},
  {nome:"Ateliê Norte", grupo:"inconclusivo", estado:"Leitura parcial", conclusao:"O material disponível é insuficiente para identificar um provedor.", evidencia:"O conjunto de exemplo inclui uma página inicial e nenhuma página de pagamento."}
];
function texto(tag, valor) {
  const el = document.createElement(tag);
  el.textContent = valor;
  return el;
}
function mostrar(grupo) {
  const lista = document.getElementById("lista");
  const visiveis = cenarios.filter(item => grupo === "todos" || item.grupo === grupo);
  lista.replaceChildren();
  document.getElementById("contagem").textContent = visiveis.length + " de 3 cenários";
  for (const item of visiveis) {
    const cartao = document.createElement("article");
    cartao.className = "demo-cartao";
    const status = texto("span", item.estado);
    status.className = "badge";
    const detalhe = document.createElement("details");
    detalhe.append(texto("summary", "Ver evidência"), texto("p", item.evidencia));
    cartao.append(texto("h3", item.nome), status, texto("p",item.conclusao), detalhe);
    lista.append(cartao);
  }
}
document.querySelectorAll("input[name=grupo]").forEach(input => input.addEventListener("change", () => mostrar(input.value)));
mostrar("todos");

function desenharRelevo(canvas, largura, altura, fase) {
  if (!largura || !altura) return;
  const escala = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(largura * escala);
  canvas.height = Math.round(altura * escala);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.scale(escala, escala);

  function ponto(x, z) {
    const crista = .62 - .26 * Math.sin(x * 5.2 + fase);
    const pico = Math.exp(-((z - crista) ** 2) / .056);
    const onda = (.34 + .14 * Math.cos(x * 6 + fase)) * pico;
    return [largura * (x * 1.24 - .28 + z * .22), altura * (.38 + z * .83 - onda - x * .16)];
  }
  function linha(pontos, cor, espessura) {
    ctx.beginPath();
    pontos.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.strokeStyle = cor;
    ctx.lineWidth = espessura;
    ctx.stroke();
  }
  for (let linhaZ = 0; linhaZ <= 48; linhaZ++) {
    const z = linhaZ / 48;
    const pontos = Array.from({length: 101}, (_, i) => ponto(i / 100 * 1.16, z));
    linha(pontos, 'rgba(137,209,255,' + (.26 + z * .55) + ')', .85);
  }
  for (let coluna = 0; coluna <= 69; coluna++) {
    const x = coluna / 69 * 1.16;
    linha(Array.from({length: 59}, (_, i) => ponto(x, i / 58)), 'rgba(125,176,255,.38)', .7);
  }
}


const relevo = document.querySelector(".relevo");
new ResizeObserver(([entrada]) => {
  const {width,height} = entrada.contentRect;
  desenharRelevo(relevo,width,height,1.2);
}).observe(relevo);
