// johnshawler.com/medieval/<slides>/  (Worker "medieval-bell", on the route johnshawler.com/medieval/*)
// Serves each compiled bell ringer, bell/<slides>/index.html, straight from the public GitHub repository, so a push to
// main publishes a new one (for example bell/9-11/ appears at johnshawler.com/medieval/9-11/). The more specific routes
// johnshawler.com/medieval/1-5 and /medieval/1-5/* belong to the Worker "medieval-1-5" and win over this one.
const ORIGIN = 'https://raw.githubusercontent.com/johnshawler/medieval/main';
const ID = /^\/medieval\/(\d+(?:-\d+)?(?:_\d+(?:-\d+)?)*)(\/|\/index\.html)?$/;   // 6-8, 2_4_6, 2-4_7 ...
const TTL = 300;

function plain(status, text, extra) {
  const headers = Object.assign({ 'content-type': 'text/plain; charset=utf-8' }, extra || {});
  return new Response(text + '\n', { status, headers });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.protocol === 'http:') { url.protocol = 'https:'; return Response.redirect(url.toString(), 301); }
    if (request.method !== 'GET' && request.method !== 'HEAD') return plain(405, 'Method not allowed', { allow: 'GET, HEAD' });
    const m = ID.exec(url.pathname);
    if (!m) return plain(404, 'Not found');
    // without the final slash, send the browser to the folder address
    if (!m[2]) { url.pathname = '/medieval/' + m[1] + '/'; return Response.redirect(url.toString(), 301); }

    const cache = caches.default, key = new Request(url.origin + '/medieval/' + m[1] + '/', { method: 'GET' });
    const hit = await cache.match(key);
    if (hit) return request.method === 'HEAD' ? new Response(null, { headers: hit.headers }) : hit;

    const upstream = await fetch(ORIGIN + '/bell/' + m[1] + '/index.html');
    if (upstream.status === 404) return plain(404, 'Not found');
    if (!upstream.ok) return plain(502, 'The bell ringer could not be loaded. Try again in a minute.');
    const headers = new Headers({ 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=' + TTL, 'x-content-type-options': 'nosniff' });
    const etag = upstream.headers.get('etag'); if (etag) headers.set('etag', etag);
    if (request.method === 'HEAD') return new Response(null, { headers });
    const [forCache, forClient] = upstream.body.tee();
    ctx.waitUntil(cache.put(key, new Response(forCache, { headers })));
    return new Response(forClient, { headers });
  },
};
