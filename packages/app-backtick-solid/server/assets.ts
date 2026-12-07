import { readFileSync } from 'node:fs'

const manifest = JSON.parse(
  readFileSync(
    new URL('../../../client/.vite/manifest.json', import.meta.url),
    'utf8',
  ),
) as Record<string, { file: string }>

export function asset(entry: string): string {
  return `/${manifest[entry]!.file}`
}
