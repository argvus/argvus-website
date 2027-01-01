import fs from 'node:fs/promises'
import path from 'node:path'

const generatedVersionDir = /^\d+(?:\.\d+)*(?:[-+][A-Za-z0-9.-]+)?$/
const root = process.cwd()

// Each locale directory holds its own version directories.
const docsDirectory = path.join(root, 'src/content/docs')
await removeVersionDirectories(docsDirectory)
for (const locale of await listDirectories(docsDirectory)) {
  await removeVersionDirectories(path.join(docsDirectory, locale))
}

await removeGeneratedVersionConfigs(path.join(root, 'src/content/versions'))

async function listDirectories(directory) {
  try {
    const entries = await fs.readdir(directory, { withFileTypes: true })
    return entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name)
  } catch (error) {
    if (error.code === 'ENOENT') return []
    throw error
  }
}

async function removeVersionDirectories(directory) {
  const versions = (await listDirectories(directory)).filter((name) => generatedVersionDir.test(name))
  await Promise.all(
    versions.map((name) => fs.rm(path.join(directory, name), { recursive: true, force: true })),
  )
}

async function removeGeneratedVersionConfigs(directory) {
  let entries

  try {
    entries = await fs.readdir(directory, { withFileTypes: true })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }

  await Promise.all(
    entries
      .filter(
        (entry) =>
          entry.isFile() &&
          entry.name.endsWith('.json') &&
          generatedVersionDir.test(entry.name.slice(0, -'.json'.length)),
      )
      .map((entry) => fs.rm(path.join(directory, entry.name), { force: true })),
  )
}
