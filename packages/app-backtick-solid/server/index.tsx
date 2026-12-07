import { cs } from '@backtickjs/core'
import { serve } from '@hono/node-server'
import { serveStatic } from '@hono/node-server/serve-static'
import { Hono } from 'hono'
import { compress } from 'hono/compress'
import { toHtml } from './html.js'
import { ClientSideRenderedDetail } from './pages/ClientSideRenderedDetail.js'
import { ClientSideRenderedTable } from './pages/ClientSideRenderedTable.js'
import { Home } from './pages/Home.js'
import { InitialLoad } from './pages/InitialLoad.js'
import { SSRImgJpeg } from './pages/SSRImgJpeg.js'
import { SSRImgWebp } from './pages/SSRImgWebp.js'
import { SSRThroughput } from './pages/SSRThroughput.js'
import { ServerSideRenderedTable } from './pages/ServerSideRenderedTable.js'
import { ServerSideRenderedDetail } from './pages/ServerSideRenderedDetail.js'

const initialLoadCss = '../testdata/src/initial-load.css'
const ssrImagesCss = '../testdata/src/ssr-images.css'

const app = new Hono()
app.use(compress())

app.get('/', async (c) => {
  return c.html(await toHtml(<Home />))
})
app.get('/ssr-throughput', async (c) => {
  return c.html(await toHtml(<SSRThroughput />))
})
app.get('/server-side-rendered', async (c) => {
  return c.html(await toHtml(<ServerSideRenderedTable />))
})
app.get('/server-side-rendered/:id', async (c) => {
  const id = c.req.param('id')
  return c.html(await toHtml(<ServerSideRenderedDetail id={id} />))
})
app.get('/client-side-rendered', async (c) => {
  return c.html(await toHtml(cs`<$ClientSideRenderedTable />`))
})
app.get('/client-side-rendered/:id', async (c) => {
  const id = c.req.param('id')
  return c.html(await toHtml(cs`<$ClientSideRenderedDetail id={$id} />`))
})
app.get('/initial-load', async (c) => {
  return c.html(await toHtml(<InitialLoad />, initialLoadCss))
})
app.get('/ssr-img-jpeg', async (c) => {
  return c.html(await toHtml(<SSRImgJpeg />, ssrImagesCss))
})
app.get('/ssr-img-webp', async (c) => {
  return c.html(await toHtml(<SSRImgWebp />, ssrImagesCss))
})

app.use(
  '/assets/*',
  serveStatic({
    root: './dist/client',
    onFound: (_path, c) => {
      c.header('Cache-Control', 'public, max-age=31536000, immutable')
    },
  }),
)
app.use('*', serveStatic({ root: './dist/client' }))

const hostname = process.env.HOST ?? '127.0.0.1'
const port = Number(process.env.PORT ?? 3000)
serve({ fetch: app.fetch, hostname, port }, () => {
  console.log(`Backtick.js server on http://${hostname}:${port}`)
})
