import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { packagesDir } from '../../../utils/paths.ts'
import type { ServerRenderHandler } from '../types.ts'

export async function buildHandler(): Promise<ServerRenderHandler> {
  const entryPath = join(
    packagesDir,
    'app-backtick-solid',
    'dist',
    'server',
    'app-backtick-solid',
    'server',
    'app.js',
  )
  const { app } = (await import(pathToFileURL(entryPath).href)) as {
    app: { fetch: (request: Request) => Response | Promise<Response> }
  }

  return {
    type: 'web',
    handler: async (request) => app.fetch(request),
  }
}
