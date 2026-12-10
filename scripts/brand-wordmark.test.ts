import assert from 'node:assert/strict'
import { test } from 'node:test'
import { wrapWordmark } from '../src/lib/brand-wordmark.ts'

const span = '<span class="argvus-wordmark" translate="no">ARGVUS</span>'

test('wraps the word in visible text', () => {
  assert.equal(wrapWordmark('<p>ARGVUS and ARGVUS.</p>'), `<p>${span} and ${span}.</p>`)
  assert.equal(wrapWordmark('<h1>ARGVUSへようこそ</h1>'), `<h1>${span}へようこそ</h1>`)
  assert.equal(wrapWordmark('<header>ARGVUS</header>'), `<header>${span}</header>`)
})

test('leaves attributes, identifiers and other cases alone', () => {
  const html = '<img alt="a > ARGVUS"><p data-x=\'ARGVUS\'>ARGVUS_HOME argvus-hyprland XARGVUS</p>'
  assert.equal(wrapWordmark(html), html)
})

test('leaves head, code, scripts, styles, svg and form text alone', () => {
  const html = [
    '<head><title>ARGVUS</title></head>',
    '<pre><code>ARGVUS</code> ARGVUS</pre>',
    '<script>const a = "</p>ARGVUS"</script>',
    '<style>/* ARGVUS */</style>',
    '<!-- ARGVUS -->',
    '<svg><text>ARGVUS</text></svg>',
    '<select><option>ARGVUS</option></select>',
  ].join('')
  assert.equal(wrapWordmark(html), html)
})

test('resumes after a skipped or self-closing element', () => {
  assert.equal(wrapWordmark('<svg/><code>x</code> ARGVUS'), `<svg/><code>x</code> ${span}`)
})
