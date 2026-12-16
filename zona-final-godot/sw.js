// Zona Final PWA service worker.
// Estrategia: rede primeiro (atualiza ao reabrir quando ha versao nova),
// cache como reserva para abrir offline. A versao e carimbada a cada
// build; trocar a versao limpa o cache antigo.
//
// O index.wasm (43,7 MB) vai dividido em 3 partes para caber no limite
// de upload do GitHub. A pagina remonta as partes ao carregar; aqui as
// partes entram no cache (rede primeiro) para o jogo abrir offline, e
// um pedido direto de index.wasm tambem e remontado das partes.
const VERSION = "20261216123100-split1";
const CACHE = "zona-final-" + VERSION;
const WASM_PARTS = [
  "./index.wasm.part1",
  "./index.wasm.part2",
  "./index.wasm.part3"
];
const WASM_TOTAL = 43699190;
// Arquivos pequenos pre-cacheados na instalacao. As partes do wasm nao
// entram aqui para nao baixar 43 MB duas vezes na primeira visita: elas
// sao cacheadas ao serem baixadas pelo carregamento do jogo.
const CORE = [
  "./",
  "./index.html",
  "./index.js",
  "./index.pck",
  "./index.png",
  "./index.icon.png",
  "./index.audio.worklet.js",
  "./index.audio.position.worklet.js",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.allSettled(CORE.map((url) => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Rede primeiro, guardando copia no cache; sem rede, usa o cache.
async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const response = await fetch(request);
    if (response && response.ok && new URL(request.url).origin === self.location.origin) {
      cache.put(request, response.clone()).catch(() => {});
    }
    return response;
  } catch (err) {
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    throw err;
  }
}

// Remonta o index.wasm a partir das partes (rede primeiro, cache offline).
function wasmFromParts() {
  let idx = 0;
  let reader = null;
  const stream = new ReadableStream({
    async pull(controller) {
      try {
        while (true) {
          if (!reader) {
            if (idx >= WASM_PARTS.length) {
              controller.close();
              return;
            }
            const partUrl = new URL(WASM_PARTS[idx++], self.location.href).href;
            const res = await networkFirst(new Request(partUrl));
            if (!res.ok) throw new Error("Falha ao baixar parte do jogo (" + res.status + ")");
            reader = res.body.getReader();
          }
          const chunk = await reader.read();
          if (chunk.done) {
            reader = null;
            continue;
          }
          controller.enqueue(chunk.value);
          return;
        }
      } catch (err) {
        controller.error(err);
      }
    },
    cancel() {
      if (reader) reader.cancel().catch(() => {});
    }
  });
  return new Response(stream, {
    status: 200,
    headers: {
      "Content-Type": "application/wasm",
      "Content-Length": String(WASM_TOTAL)
    }
  });
}

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (/(^|\/)index\.wasm$/.test(url.pathname)) {
    event.respondWith(wasmFromParts());
    return;
  }
  event.respondWith(
    networkFirst(event.request).catch(() => caches.match("./index.html"))
  );
});
