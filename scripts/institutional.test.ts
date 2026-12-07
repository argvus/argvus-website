import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { INSTITUTIONAL_PAGES, LINK_TARGETS, SECTION_LINKS, TEAM } from '../src/lib/institutional-pages.ts'

const read = (path: string) => readFileSync(new URL(`../src/${path}`, import.meta.url), 'utf-8')
const languages: { code: string }[] = JSON.parse(read('lib/site-languages.json'))
const load = (code: string) => JSON.parse(read(`i18n/institutional/${code}.json`))

/** Key and array layout of a value, ignoring the translated text itself. */
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape)
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, key === 'id' ? item : shape(item)]))
  }
  return typeof value
}

const english = load('en')

test('every section with links exists and every link has a label', () => {
  for (const page of INSTITUTIONAL_PAGES) {
    const ids = english[page].sections.map(({ id }: { id: string }) => id)
    for (const id of Object.keys(SECTION_LINKS[page])) assert.ok(ids.includes(id), `${page}#${id}`)
  }
  assert.deepEqual(Object.keys(english.links).sort(), Object.keys(LINK_TARGETS).sort())
})

for (const { code } of languages) {
  test(`${code}: institutional content matches the English structure`, () => {
    const content = load(code)
    assert.deepEqual(shape(content), shape(english))
    const text = JSON.stringify(content)
    assert.ok(!text.includes('__T'), 'translation placeholder left in content')
    assert.ok(!text.includes('""'), 'empty string in content')
  })
}

test('every ownership text marks the organization link exactly once', () => {
  for (const { code } of languages) {
    const { statement, footerNote, about, philosophy } = load(code).ownership
    // The about page's last paragraph is about community participation only.
    for (const text of [statement, footerNote, philosophy, ...about.slice(0, -1)]) {
      assert.equal(text.split('{org}').length, 2, `${code}: ${text}`)
    }
  }
})

test('every team member has text in every language and a listed section', () => {
  const groups = english.team.sections.map(({ id }: { id: string }) => id)
  for (const { id, group } of TEAM) {
    assert.ok(groups.includes(group), `${id}: ${group}`)
    for (const { code } of languages) assert.ok(load(code).members[id]?.bio, `${code}: ${id}`)
  }
})

test('OrbitBits is an organization and nobody is the CEO of ARGVUS', () => {
  for (const code of ['en', 'pt-br', 'pt-pt']) {
    const text = JSON.stringify(load(code))
    assert.doesNotMatch(text, /\b(company|empresa|companhia|corporation)\b/i, code)
    assert.doesNotMatch(text, /CEO\)? (of|do|da) (the )?ARGVUS/i, code)
  }
  for (const { roles } of TEAM) {
    for (const { title, at } of roles) assert.ok(!(at === 'ARGVUS' && /CEO|Chief/.test(title)))
  }
})
