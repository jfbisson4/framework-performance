import { cs } from '@backtickjs/core'
import { For } from 'solid-js' with { backtick: 'client' }

export const ClientSideRenderedTable = cs`() => {
  const entries = Array.from({ length: 1000 }, () => ({
    id: crypto.randomUUID(),
    name: crypto.randomUUID(),
  }))

  return (
    <table>
      <tbody>
        <$For each={entries}>
          {(entry) => (
            <tr>
              <td>{entry.id}</td>
              <td>{entry.name}</td>
              <td>
                <a href={'/client-side-rendered/' + entry.id}>View →</a>
              </td>
            </tr>
          )}
        </$For>
      </tbody>
    </table>
  )
}`
