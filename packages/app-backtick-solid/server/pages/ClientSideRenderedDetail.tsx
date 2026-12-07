import { cs } from '@backtickjs/core'

export const ClientSideRenderedDetail = cs`(props: { id: string }) => (
  <p id="detail-id">{props.id}</p>
)`
