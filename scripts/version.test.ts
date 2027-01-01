import assert from 'node:assert/strict'
import { test } from 'node:test'
import { withoutVersion } from './finalize-version.mjs'
import { isNewer, versionFromTag } from './release-version.mjs'

test('reads the version of a release tag', () => {
  assert.equal(versionFromTag('v0.1.1'), '0.1.1')
  for (const tag of ['0.1.1', 'v0.1', 'v0.1.1-rc1', 'v1.2.3"; rm', '', undefined]) {
    assert.throws(() => versionFromTag(tag))
  }
})

test('compares versions by number, not by text', () => {
  assert.equal(isNewer('0.1.1', '0.1.0'), true)
  assert.equal(isNewer('0.1.10', '0.1.9'), true)
  assert.equal(isNewer('1.0.0', '0.9.9'), true)
  assert.equal(isNewer('0.1.1', '0.1.1'), false)
  assert.equal(isNewer('0.1.9', '0.2.0'), false)
})

test('removes the version from a documentation address', () => {
  assert.equal(withoutVersion('/0.1.0/docs/argvus-ai/'), '/docs/argvus-ai/')
  assert.equal(withoutVersion('/pt-pt/0.1.0/docs/'), '/pt-pt/docs/')
  assert.equal(withoutVersion('/0.1.0'), '/')
})

test('leaves addresses without a version alone', () => {
  for (const pathname of ['/docs/missing/', '/pt/docs/', '/news/0.1.0/', '//0.1.0/evil.example/']) {
    assert.equal(withoutVersion(pathname), null)
  }
  // The browser would read a leading "//" as another host.
  assert.equal(withoutVersion('/0.1.0//evil.example/'), null)
})
