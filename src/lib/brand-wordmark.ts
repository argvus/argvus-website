// Wraps every visible "ARGVUS" of a rendered page in the wordmark span, so the
// official typeface applies to content, translations and generated docs alike.

const WORD = /(?<![A-Za-z0-9_])ARGVUS(?![A-Za-z0-9_])/g
const SPAN = '<span class="argvus-wordmark" translate="no">ARGVUS</span>'

// Comments, whole script/style blocks, and tags (quoted attributes may hold ">").
const TOKEN =
  /<!--[\s\S]*?-->|<(script|style)\b(?:"[^"]*"|'[^']*'|[^'">])*>[\s\S]*?<\/\1\s*>|<\/?[A-Za-z!](?:"[^"]*"|'[^']*'|[^'">])*>/gi

// Text that cannot hold markup, is not shown as prose, or is code.
const SKIPPED = new Set([
  'code',
  'head',
  'kbd',
  'option',
  'pre',
  'samp',
  'select',
  'svg',
  'textarea',
  'title',
])

export function wrapWordmark(html: string): string {
  let output = ''
  let textStart = 0
  let skipDepth = 0

  const takeText = (end: number) => {
    const text = html.slice(textStart, end)
    return skipDepth ? text : text.replace(WORD, SPAN)
  }

  for (const match of html.matchAll(TOKEN)) {
    const [token] = match
    output += takeText(match.index) + token
    textStart = match.index + token.length

    const tag = /^<(\/?)([A-Za-z][\w-]*)/.exec(token)
    if (!tag || !SKIPPED.has(tag[2].toLowerCase()) || token.endsWith('/>')) continue
    skipDepth = tag[1] ? Math.max(skipDepth - 1, 0) : skipDepth + 1
  }

  return output + takeText(html.length)
}
