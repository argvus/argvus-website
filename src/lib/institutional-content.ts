import type { InstitutionalContent } from './institutional-pages'
import siteLanguages from './site-languages.json'

const files = import.meta.glob<InstitutionalContent>('../i18n/institutional/*.json', {
  eager: true,
  import: 'default',
})

/** Every site language must ship its own file; there is no silent English fallback. */
export function institutionalContent(lang: string): InstitutionalContent {
  const content = files[`../i18n/institutional/${lang}.json`]
  if (!content) throw new Error(`Missing institutional content for locale: ${lang}`)
  return content
}

export const SITE_LANGUAGES = siteLanguages
