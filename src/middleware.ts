import { defineMiddleware } from 'astro:middleware'
import { version } from '../version.json'
import wordmarkFont from './fonts/ARGVUS.woff2?inline'
import { wrapWordmark } from './lib/brand-wordmark'
import siteConfig from './site-config.json'

// The maintenance page uses a public stylesheet, which cannot reach src/fonts.
const maintenanceFontCss = `<style>
      @font-face { font-family: 'ARGVUS'; src: url(${wordmarkFont}) format('woff2'); }
      .argvus-wordmark { font-family: 'ARGVUS', sans-serif; font-size: 0.9em; }
    </style>`

const maintenanceHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex, nofollow" />
    <title>ARGVUS - A modular desktop environment for Wayland and Arch Linux, built on Hyprland.</title>
    <link rel="icon" type="image/png" href="/favicon.png" />
    <link rel="stylesheet" href="/maintenance.css" />
    ${maintenanceFontCss}
  </head>
  <body>
    <main>
      <img class="logo" src="/favicon.png" alt="" width="112" height="112" />
      <h1>
        <img
          class="wordmark"
          src="/brand/argvus-wordmark.svg"
          alt="ARGVUS"
          width="240"
          height="32"
        />
      </h1>
      <p style="margin-bottom: 20px; color: white; opacity: 0.82;">A modular desktop environment for Wayland and Arch Linux, built on Hyprland.</p>
      <p><small>ARGVUS ${version} is available. This site will be back soon! <br/>Follow the development on our <a href="https://github.com/argvus/">GitHub</a></small></p>
    </main>
  </body>
</html>`

const assetPathPattern = /\.(?:css|js|mjs|json|png|jpe?g|webp|gif|svg|ico|txt|xml|woff2?)$/i

async function brandPage(response: Response): Promise<Response> {
  if (!response.headers.get('content-type')?.startsWith('text/html')) return response

  const headers = new Headers(response.headers)
  headers.delete('content-length')
  return new Response(wrapWordmark(await response.text()), {
    status: response.status,
    statusText: response.statusText,
    headers,
  })
}

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url

  if (
    siteConfig.maintenance &&
    (context.request.method === 'GET' || context.request.method === 'HEAD') &&
    !pathname.startsWith('/_astro/') &&
    !pathname.startsWith('/_image') &&
    !assetPathPattern.test(pathname)
  ) {
    return new Response(context.request.method === 'HEAD' ? null : wrapWordmark(maintenanceHtml), {
      status: 503,
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'cache-control': 'no-store',
        'retry-after': '3600',
      },
    })
  }

  return brandPage(await next())
})
