import { serve } from '@hono/node-server'
import { app } from './app.js'

const hostname = process.env.HOST ?? '127.0.0.1'
const port = Number(process.env.PORT ?? 3000)
serve({ fetch: app.fetch, hostname, port }, () => {
  console.log(`Backtick.js server on http://${hostname}:${port}`)
})
