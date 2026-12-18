import { expect, test } from 'bun:test'
import type { Services } from 'fyrqo/client'
import { loadApp, testClient } from 'fyrqo/test'

test('GET /hello', async () => {
  await using app = await loadApp(process.cwd(), { service: 'api' })
  const api = testClient<Services['api']>(app)
  const answer = await api.get('/hello')
  expect(answer.message).toBeTruthy()
}, 60_000)
