/**
 * Structure shared by the institutional pages (Team, Community, Philosophy, Privacy).
 * Text lives in `src/i18n/institutional/<locale>.json`; URLs live here so they
 * are declared once for every language.
 */

export type SiteLang =
  | 'en' | 'pt-br' | 'pt-pt' | 'es' | 'fr' | 'it' | 'zh' | 'ja' | 'de'
  | 'ru' | 'ko' | 'hi' | 'ar' | 'bn' | 'id' | 'ur' | 'vi' | 'tr'

export const INSTITUTIONAL_PAGES = ['team', 'community', 'philosophy', 'privacy'] as const

export type InstitutionalPageId = (typeof INSTITUTIONAL_PAGES)[number]

/** `[term, description]` renders as a definition; a string as a plain item. */
export type ListItem = string | [string, string]

export interface Section {
  id: string
  title: string
  paragraphs?: string[]
  list?: ListItem[]
  /** Paragraphs shown after the list. */
  after?: string[]
}

export interface PageContent {
  title: string
  /** Full document title; defaults to `<title> — ARGVUS`. */
  metaTitle?: string
  description: string
  eyebrow: string
  updated?: string
  intro: string[]
  sections: Section[]
  closing?: string
}

export type LinkId =
  | 'communityPage' | 'feedback' | 'telegramChannel' | 'telegramGlobal' | 'telegramBrazil'
  | 'issues' | 'security' | 'organization' | 'contributing' | 'repository'
  | 'email' | 'githubPrivacy' | 'googlePrivacy' | 'paypalPrivacy' | 'telegramPrivacy'

/** `{org}` in these texts marks where the OrbitBits link goes. */
export interface OwnershipContent {
  footerNote: string
  statement: string
  title: string
  about: string[]
  philosophy: string
}

export interface AboutContent {
  metaTitle: string
  description: string
  visionTitle: string
  vision: string[]
  philosophyLink: string
  founderTitle: string
  founder: string
  teamLink: string
}

export type MemberId = 'william-canin'

/**
 * Verified people only. A new maintainer or contributor is one entry here, one
 * text block per language under `members`, and an image in `src/images/team/`.
 * `group` is the id of the team page section that lists the person. Role titles
 * are official and stay in English.
 */
export const TEAM: {
  id: MemberId
  name: string
  group: 'leadership' | 'maintainers' | 'contributors'
  roles: { title: string; at: string }[]
  github: string
}[] = [
  {
    id: 'william-canin',
    name: 'William C. Canin',
    group: 'leadership',
    roles: [
      { title: 'Founder & Project Lead', at: 'ARGVUS' },
      { title: 'Founder & Chief Executive Officer (CEO)', at: 'OrbitBits' },
    ],
    github: 'https://github.com/williamcanin',
  },
]

/** The organization that owns and maintains ARGVUS. */
export const ORGANIZATION = { name: 'OrbitBits', url: 'https://orbitbits.com' }

export type InstitutionalContent = Record<InstitutionalPageId, PageContent> & {
  nav: { menu: string; about: string } & Record<InstitutionalPageId, string>
  toc: string
  links: Record<LinkId, string>
  ownership: OwnershipContent
  about: AboutContent
  members: Record<MemberId, { bio: string; imageAlt: string }>
}

export const CONTACT_EMAIL = 'hello.argvus@gmail.com'

export const LINK_TARGETS: Record<LinkId, { href: string; icon: string }> = {
  // A path without a scheme is a page of this site, in the current language.
  communityPage: { href: 'community/', icon: 'fa-solid fa-users' },
  feedback: { href: 'https://github.com/argvus/feedback/issues', icon: 'fa-regular fa-comments' },
  telegramChannel: { href: 'https://t.me/argvusdesktop', icon: 'fa-brands fa-telegram' },
  telegramGlobal: { href: 'https://t.me/argvuscommunity', icon: 'fa-brands fa-telegram' },
  telegramBrazil: { href: 'https://t.me/argvuscommunity_br', icon: 'fa-brands fa-telegram' },
  issues: { href: 'https://github.com/argvus/argvus/issues', icon: 'fa-solid fa-bug' },
  security: { href: 'https://github.com/argvus/.github/blob/main/SECURITY.md', icon: 'fa-solid fa-shield-halved' },
  organization: { href: 'https://github.com/orgs/argvus/repositories', icon: 'fa-brands fa-github' },
  contributing: { href: 'https://github.com/argvus/.github/blob/main/CONTRIBUTING.md', icon: 'fa-solid fa-code-pull-request' },
  repository: { href: 'https://github.com/argvus/argvus', icon: 'fa-brands fa-github' },
  email: { href: `mailto:${CONTACT_EMAIL}`, icon: 'fa-regular fa-envelope' },
  githubPrivacy: { href: 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement', icon: 'fa-brands fa-github' },
  googlePrivacy: { href: 'https://policies.google.com/privacy', icon: 'fa-brands fa-google' },
  paypalPrivacy: { href: 'https://www.paypal.com/webapps/mpp/ua/privacy-full', icon: 'fa-brands fa-paypal' },
  telegramPrivacy: { href: 'https://telegram.org/privacy', icon: 'fa-brands fa-telegram' },
}

/** Links rendered under each section, keyed by page and section id. */
export const SECTION_LINKS: Record<InstitutionalPageId, Record<string, LinkId[]>> = {
  team: {
    contributors: ['communityPage', 'contributing', 'organization'],
  },
  community: {
    questions: ['feedback', 'telegramGlobal', 'telegramBrazil', 'telegramChannel'],
    issues: ['issues', 'security'],
    contribute: ['organization', 'repository', 'contributing'],
    share: ['feedback', 'telegramGlobal'],
  },
  philosophy: {},
  privacy: {
    'third-parties': ['githubPrivacy', 'googlePrivacy', 'paypalPrivacy', 'telegramPrivacy'],
    contact: ['email'],
  },
}

/** Community sections presented as side-by-side cards. */
export const CARD_SECTIONS: Record<string, string> = {
  questions: 'fa-regular fa-comments',
  issues: 'fa-solid fa-bug',
  contribute: 'fa-solid fa-code-branch',
  share: 'fa-solid fa-share-nodes',
}
