import { contract } from 'fyrqo/openapi'
import { s } from 'fyrqo/openapi'

const Result = s.object({ message: s.string() })

export const GETContract = contract({
  method: 'GET',
  path: '/hello',
  responses: { 200: Result },
})

export const POSTContract = contract({
  method: 'POST',
  path: '/hello',
  body: Result, responses: { 200: Result },
})
