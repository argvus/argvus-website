// Runs after the Astro build. Publishes version.json, which the deploy workflow
// compares with the latest release, and makes the 404 page send the address of an
// older documentation version to the same page of the current documentation.
import { copyFile, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

/** Removes the version from a documentation path; returns null when it has none. */
export function withoutVersion(pathname) {
  const match = /^(\/[a-z]{2}(?:-[a-z]{2})?)?\/\d+\.\d+\.\d+(\/(?!\/).*)?$/.exec(pathname)
  return match ? `${match[1] ?? ''}${match[2] ?? '/'}` : null
}

const redirectScript = `<script>(() => {
  const target = (${withoutVersion})(location.pathname)
  if (target) location.replace(target + location.search + location.hash)
})()</script>`

async function finalize() {
  const outputDirectory = path.resolve('dist')
  await copyFile('version.json', path.join(outputDirectory, 'version.json'))

  const notFoundPage = path.join(outputDirectory, '404.html')
  const html = await readFile(notFoundPage, 'utf8')
  if (!html.includes('<head>')) throw new Error('dist/404.html has no <head> element.')
  // A replacer function keeps the "$" of the script out of the replacement syntax.
  await writeFile(
    notFoundPage,
    html.replace('<head>', () => `<head>${redirectScript}`),
  )
  console.log('Published version.json and the redirect of older documentation versions.')
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await finalize()
}
