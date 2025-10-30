import { z } from "../lib/validation/z"

const EnvSchema = z.object({
  DATABASE_URL: z.string().default("file:./dev.db")
})

const env = EnvSchema.parse(process.env)

if (!process.env.DATABASE_URL) process.env.DATABASE_URL = env.DATABASE_URL

export { env }