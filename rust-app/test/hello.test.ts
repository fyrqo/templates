import { expect, test } from 'bun:test'
import { loadApp, testClient } from 'fyrqo/test'

test('GET /api/hello', async () => {
  await using app = await loadApp()
  const api = testClient(app)
  const answer = await api.get('/api/hello')
  expect(answer.message).toBeTruthy()
}, 600_000)
