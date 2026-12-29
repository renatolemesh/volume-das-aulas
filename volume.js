// Roda dentro do player da Mediastream (mdstrm.com), que a página da aula
// carrega em um iframe. Cada aula cria um <video> novo, sempre em 100%.

const JANELA_USUARIO_MS = 1500;

let salvo = null; // { volume: 0..1, muted: boolean }
let ultimaInteracao = -Infinity;

// Toda mudança feita por você atualiza "salvo", então é sempre seguro
// trazer o vídeo de volta para esse valor.
function restaurar(video) {
  if (!salvo) return;
  if (Math.abs(video.volume - salvo.volume) > 0.001) video.volume = salvo.volume;
  // Só silencia, nunca força o som: tirar o mudo sem um clique pode fazer
  // o Chrome pausar um vídeo que começou sozinho.
  if (salvo.muted && !video.muted) video.muted = true;
}

function restaurarTodos() {
  document.querySelectorAll("video").forEach(restaurar);
}

// Marca quando você mexeu no player, para separar a sua mudança de volume
// de uma mudança feita pelo próprio site.
function marcarInteracao(e) {
  if (!e.isTrusted) return;
  if (e.type === "pointermove" && e.buttons === 0) return;
  ultimaInteracao = performance.now();
}
for (const tipo of ["pointerdown", "pointermove", "pointerup", "keydown", "wheel"]) {
  window.addEventListener(tipo, marcarInteracao, { capture: true, passive: true });
}

// Evita um cabo de guerra sem fim se outra extensão também mexer no volume.
const correcoes = new WeakMap();
function podeCorrigir(video) {
  const agora = performance.now();
  const recentes = (correcoes.get(video) || []).filter((t) => agora - t < 2000);
  recentes.push(agora);
  correcoes.set(video, recentes);
  return recentes.length <= 10;
}

window.addEventListener("volumechange", (e) => {
  const video = e.target;
  if (!(video instanceof HTMLVideoElement)) return;

  if (performance.now() - ultimaInteracao < JANELA_USUARIO_MS) {
    salvo = { volume: video.volume, muted: video.muted };
    chrome.storage.local.set({ salvo });
  } else if (podeCorrigir(video)) {
    restaurar(video);
  }
}, true);

// Ao iniciar, o player põe volume 100% e chama load(), que cancela o evento
// "volumechange" pendente. Por isso o volume é conferido também em cada
// etapa do carregamento, e não só quando o vídeo aparece.
for (const tipo of ["loadstart", "loadedmetadata", "canplay", "play", "playing"]) {
  window.addEventListener(tipo, (e) => {
    if (e.target instanceof HTMLVideoElement) restaurar(e.target);
  }, true);
}

new MutationObserver((mudancas) => {
  for (const m of mudancas) {
    for (const no of m.addedNodes) {
      if (no instanceof HTMLVideoElement) restaurar(no);
      else if (no instanceof Element) no.querySelectorAll("video").forEach(restaurar);
    }
  }
}).observe(document, { childList: true, subtree: true });

chrome.storage.local.get("salvo").then((dados) => {
  if (!salvo && dados.salvo) salvo = dados.salvo;
  restaurarTodos();
});

// Se houver outra aba de aula aberta, a próxima aula dela usa o valor mais novo.
chrome.storage.onChanged.addListener((mudancas) => {
  if (mudancas.salvo?.newValue) salvo = mudancas.salvo.newValue;
});
