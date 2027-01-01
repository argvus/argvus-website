// Keeps version.json on the latest release of argvus/argvus.
//
//   node scripts/release-version.mjs           update version.json
//   node scripts/release-version.mjs --check   print deploy=true when the published
//                                              site shows an older version
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const releaseUrl = 'https://api.github.com/repos/argvus/argvus/releases/latest'
const siteVersionUrl = 'https://argvus.orbitbits.com/version.json'
const versionFile = fileURLToPath(new URL('../version.json', import.meta.url))
const attempts = 3

/** Returns the version of a release tag such as `v1.2.3`; anything else is an error. */
export function versionFromTag(tag) {
  const match = /^v(\d+\.\d+\.\d+)$/.exec(tag ?? '')
  if (!match) throw new Error(`unexpected release tag: ${JSON.stringify(tag)}`)
  return match[1]
}

/** Tells if version `a` is newer than version `b`. */
export function isNewer(a, b) {
  const [left, right] = [a, b].map((version) => version.split('.').map(Number))
  const index = left.findIndex((part, position) => part !== right[position])
  return index !== -1 && left[index] > right[index]
}

async function fetchJson(url, headers = {}) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      const response = await fetch(url, { headers, signal: AbortSignal.timeout(15_000) })
      if (!response.ok) throw new Error(`${url} answered ${response.status}`)
      return await response.json()
    } catch (error) {
      if (attempt === attempts) throw error
      await new Promise((resolve) => setTimeout(resolve, attempt * 2_000))
    }
  }
}

async function latestVersion() {
  const token = process.env.GITHUB_TOKEN
  const release = await fetchJson(releaseUrl, {
    accept: 'application/vnd.github+json',
    ...(token && { authorization: `Bearer ${token}` }),
  })
  return versionFromTag(release.tag_name)
}

// A failed lookup keeps the version in the file: the site can still be published.
async function updateVersionFile() {
  const { version: current } = JSON.parse(await readFile(versionFile, 'utf8'))
  let latest
  try {
    latest = await latestVersion()
  } catch (error) {
    console.warn(`::warning::Keeping version ${current}: ${error.message}`)
    return
  }
  if (!isNewer(latest, current)) {
    console.log(`Version ${current} is up to date.`)
    return
  }
  await writeFile(versionFile, `${JSON.stringify({ version: latest }, null, 2)}\n`)
  console.log(`Version updated from ${current} to ${latest}.`)
}

// The log goes to stderr, because stdout is the output of the workflow step.
async function checkPublishedSite() {
  const latest = await latestVersion()
  const { version: published } = await fetchJson(siteVersionUrl)
  console.error(`Latest release: ${latest}. Published site: ${published}.`)
  console.log(`deploy=${isNewer(latest, published)}`)
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await (process.argv.includes('--check') ? checkPublishedSite() : updateVersionFile())
}
