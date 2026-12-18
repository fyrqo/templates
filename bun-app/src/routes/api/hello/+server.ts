import { implement } from 'fyrqo/openapi'
import { json } from 'fyrqo/server'
import { GETContract, POSTContract } from "../../../contracts/api/hello/contract"

export const GET = implement(GETContract, async () => json({ message: 'Hello' }))

export const POST = implement(POSTContract, async (_ctx, { body }) => json(body))
