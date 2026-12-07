import { cs } from '@backtickjs/core'
import { For } from 'solid-js' with { backtick: 'client' }
import { testData } from '../../../testdata/src/ssr.js'

export async function ServerSideRenderedTable() {
  const entries = await testData()

  return cs`(
    <table>
      <tbody>
        <$For each={$entries}>
          {(entry) => (
            <tr>
              <td>{entry.id}</td>
              <td>{entry.name}</td>
              <td>
                <a href={'/server-side-rendered/' + entry.id}>View →</a>
              </td>
            </tr>
          )}
        </$For>
      </tbody>
    </table>
  )`
}
