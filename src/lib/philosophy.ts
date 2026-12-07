import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { micromark } from 'micromark'
import type { DocumentationProvider } from './documentation/providers/base'
import { createProviderFromUrl } from './documentation/providers/factory'
import { LocalFileProvider } from './documentation/providers/local'
import siteConfig from '../site-config.json'

/**
 * The Project Philosophy page has no text of its own: it renders
 * `PHILOSOPHY.md` (and `philosophy/PHILOSOPHY.<locale>.md`) from the main
 * repository at build time, read the same way as the documentation (sibling checkout when
 * present, GitHub otherwise).
 */

const REPOSITORY = 'argvus'
const BRANCH = 'main'

export interface Philosophy {
  html: string
  /** False when the locale has no translation yet and English is shown. */
  translated: boolean
}

function provider(): DocumentationProvider {
  const localDir = resolve(process.cwd(), '../../de')
  return existsSync(resolve(localDir, REPOSITORY))
    ? new LocalFileProvider(localDir)
    : createProviderFromUrl(siteConfig.documentation.url_base)
}

const translationPath = (lang: string) => `philosophy/PHILOSOPHY.${lang}.md`

const isMissing = (error: unknown) => /ENOENT|\b404\b/.test(String(error))

async function read(file: string): Promise<string> {
  return (await provider().fetchFile(REPOSITORY, file, BRANCH)).content
}

/** The page supplies its own heading, so the document's first `#` is dropped. */
const render = (markdown: string) => micromark(markdown.replace(/^#\s.*$/m, ''))

export async function loadPhilosophy(lang: string): Promise<Philosophy> {
  if (lang !== 'en') {
    try {
      return { html: render(await read(translationPath(lang))), translated: true }
    } catch (error) {
      // Only an absent translation falls back; any other failure stops the build.
      if (!isMissing(error)) throw error
      console.warn(`${translationPath(lang)} not found; showing the English text`)
    }
  }
  return { html: render(await read('PHILOSOPHY.md')), translated: lang === 'en' }
}
