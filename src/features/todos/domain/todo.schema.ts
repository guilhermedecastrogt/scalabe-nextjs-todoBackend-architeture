import { z } from "../../../lib/validation/z"

export const todoCreateSchema = z.object({
  title: z.string().trim().min(1).max(200)
})

export const todoIdSchema = z.string().min(1)

export const todoUpdateDoneSchema = z.object({
  id: todoIdSchema,
  done: z.boolean()
})