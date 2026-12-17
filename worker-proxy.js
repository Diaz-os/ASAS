// ==========================================================
// PROXY OPCIONAL (Cloudflare Workers, plano gratuito) para o METAR/TAF e os feeds RSS ao vivo.
// Este arquivo NÃO faz parte do site: ele roda no Cloudflare.
//
// Como usar:
//  1. Crie uma conta gratuita em cloudflare.com e abra "Workers & Pages" > "Create" > "Create Worker".
//  2. Cole TODO este código no editor do worker e publique (Deploy).
//  3. Copie o endereço do worker (algo como https://nome.seu-usuario.workers.dev).
//  4. No site, aba Meteorologia > "Proxy próprio", cole o endereço e salve.
//
// Segurança: só busca em domínios da lista PERMITIDOS e só responde por GET.
// Acrescente à lista os sites de notícias cujo feed você quiser ler.
// Para limitar quem usa seu proxy, troque ORIGEM_SITE pelo endereço onde seu site está publicado.
// ==========================================================
const PERMITIDOS = ["aviationweather.gov", "www.aviationweather.gov", "www.gov.br", "agenciainfra.com"];
const ORIGEM_SITE = "*"; // ex.: "https://seu-site.netlify.app"

export default {
  async fetch(req) {
    const cors = { "Access-Control-Allow-Origin": ORIGEM_SITE, "Access-Control-Allow-Methods": "GET", "Vary": "Origin" };
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (req.method !== "GET") return new Response("Método não permitido", { status: 405, headers: cors });
    const alvo = new URL(req.url).searchParams.get("url");
    if (!alvo) return new Response("Informe ?url=", { status: 400, headers: cors });
    let u; try { u = new URL(alvo); } catch (e) { return new Response("URL inválida", { status: 400, headers: cors }); }
    if (u.protocol !== "https:" || !PERMITIDOS.includes(u.hostname)) return new Response("Domínio não permitido", { status: 403, headers: cors });
    const r = await fetch(u.toString(), { headers: { "User-Agent": "AsasDoBrasil-proxy/1.0" }, cf: { cacheTtl: 120 } });
    const h = new Headers(cors); h.set("Content-Type", r.headers.get("Content-Type") || "text/plain; charset=utf-8");
    return new Response(r.body, { status: r.status, headers: h });
  },
};
