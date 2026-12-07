import { build } from '@backtickjs/bundler'
import { cs, type Client } from '@backtickjs/core'
import type { JSX } from '@backtickjs/jsx-solid/jsx-runtime'
import { asset } from './assets.js'

const modules = {
  'solid-js': '1.9.17',
  'solid-js/web': '1.9.17',
}

export async function toHtml(
  element: JSX.Element | Client<JSX.Element>,
  stylesheet?: string,
): Promise<string> {
  const page = cs`() => $element`
  const { code } = await build({ input: page, modules })
  const link = stylesheet
    ? `<link rel="stylesheet" href="${asset(stylesheet)}">`
    : ''

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    ${link}
    <script type="module" src="${asset('client/index.ts')}"></script>
  </head>
  <body>
    <script type="text/plain" id="bundle">${code}</script>
  </body>
</html>`
}
