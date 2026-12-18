import { contract } from 'fyrqo/openapi'
import { s } from 'fyrqo/openapi'

const Result = s.object({ message: s.string() })

export const GETContract = contract({
  method: 'GET',
  path: '/api/hello',
  responses: { 200: Result },
})

export const POSTContract = contract({
  method: 'POST',
  path: '/api/hello',
  body: Result, responses: { 200: Result },
})
