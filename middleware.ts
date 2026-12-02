// Temporary password gate while Ourly is in development.
// Vercel runs this before every request. Delete this file at launch.
//
// Set PREVIEW_USER and PREVIEW_PASS in Vercel → Settings → Environment Variables.
// If they are not set, the site stays locked.

declare const process: { env: Record<string, string | undefined> };

export const config = { matcher: '/:path*' };

export default function middleware(request: Request) {
  const expectedUser = process.env.PREVIEW_USER;
  const expectedPass = process.env.PREVIEW_PASS;

  const auth = request.headers.get('authorization');
  if (expectedUser && expectedPass && auth?.startsWith('Basic ')) {
    try {
      const decoded = atob(auth.slice(6));
      const sep = decoded.indexOf(':');
      const user = decoded.slice(0, sep);
      const pass = decoded.slice(sep + 1);
      if (sep !== -1 && user === expectedUser && pass === expectedPass) {
        return; // authorized: serve the site
      }
    } catch {
      // malformed header: fall through to 401
    }
  }

  return new Response('Authentication required', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Ourly preview", charset="UTF-8"',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}
