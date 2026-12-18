import { implement } from 'fyrqo/openapi'
import { greet } from 'rust:rust_app_server'
import { json } from 'fyrqo/server'
import { GETContract, POSTContract } from "../../../contracts/api/hello/contract"

export const GET = implement(GETContract, async () => json({ message: await greet('world') }))

export const POST = implement(POSTContract, async (_ctx, { body }) => json(body))
