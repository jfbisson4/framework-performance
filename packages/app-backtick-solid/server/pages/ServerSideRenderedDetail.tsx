import { cs } from '@backtickjs/core'

export function ServerSideRenderedDetail({ id }: { id: string }) {
  return cs`<p id="detail-id">{$id}</p>`
}
