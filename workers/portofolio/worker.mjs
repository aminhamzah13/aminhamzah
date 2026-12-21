// portofolio.aminhamzah.com: meneruskan setiap request ke halaman yang disajikan GitHub Pages
// di aminhamzah.com/portofolio/. Kode halamannya tetap satu, di folder portofolio/ repo ini.
const ORIGIN = 'https://aminhamzah.com';
const BASE = '/portofolio';

// Header yang dibawa ke GitHub Pages: cukup untuk negosiasi konten dan cache.
const FORWARDED_HEADERS = ['accept', 'accept-encoding', 'accept-language', 'if-none-match', 'if-modified-since', 'user-agent'];

export default {
  async fetch(request) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
    }

    const url = new URL(request.url);
    const upstream = new URL(BASE + url.pathname + url.search, ORIGIN);

    const headers = new Headers();
    for (const name of FORWARDED_HEADERS) {
      const value = request.headers.get(name);
      if (value) headers.set(name, value);
    }

    const response = await fetch(upstream, { method: request.method, headers, redirect: 'manual' });

    // Redirect dari GitHub Pages (misalnya folder tanpa garis miring) menunjuk ke aminhamzah.com/portofolio/...;
    // ubah kembali ke alamat subdomain supaya pengunjung tidak berpindah domain.
    const location = response.headers.get('Location');
    if (location) {
      const target = new URL(location, upstream);
      if (target.origin === ORIGIN && (target.pathname === BASE || target.pathname.startsWith(BASE + '/'))) {
        const redirected = new Headers(response.headers);
        redirected.set('Location', (target.pathname.slice(BASE.length) || '/') + target.search);
        return new Response(null, { status: response.status, headers: redirected });
      }
    }

    return response;
  },
};
