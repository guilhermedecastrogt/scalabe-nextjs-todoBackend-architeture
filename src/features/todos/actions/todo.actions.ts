'use server'

import { revalidatePath } from "next/cache"
import { todoRepo } from "../repo/prisma.todo.repo"
import { todoCreateSchema, todoIdSchema, todoUpdateDoneSchema } from "../domain/todo.schema"

export async function createTodo(formData: FormData) {
  const title = formData.get("title")
  const parsed = todoCreateSchema.safeParse({ title: typeof title === "string" ? title : "" })
  if (!parsed.success) return
  await todoRepo.create(parsed.data.title)
  revalidatePath("/todos")
}

export async function setTodoDone(formData: FormData) {
  const id = formData.get("id")
  const doneRaw = formData.get("done")
  const idStr = typeof id === "string" ? id : ""
  const doneStr = typeof doneRaw === "string" ? doneRaw : "false"
  const parsed = todoUpdateDoneSchema.safeParse({ id: idStr, done: doneStr === "true" })
  if (!parsed.success) return
  await todoRepo.setDone(parsed.data.id, parsed.data.done)
  revalidatePath("/todos")
}

export async function deleteTodo(formData: FormData) {
  const id = formData.get("id")
  const idStr = typeof id === "string" ? id : ""
  const parsed = todoIdSchema.safeParse(idStr)
  if (!parsed.success) return
  await todoRepo.delete(parsed.data)
  revalidatePath("/todos")
}