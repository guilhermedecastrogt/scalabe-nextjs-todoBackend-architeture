import prisma from "../../../lib/db/prisma"
import { Todo } from "../domain/todo"
import { TodoRepo } from "./todo.repo"

class PrismaTodoRepo implements TodoRepo {
  async findAll(): Promise<Todo[]> {
    return prisma.todo.findMany({ orderBy: { createdAt: "desc" } })
  }
  async create(title: string): Promise<Todo> {
    return prisma.todo.create({ data: { title } })
  }
  async setDone(id: string, done: boolean): Promise<Todo> {
    return prisma.todo.update({ where: { id }, data: { done } })
  }
  async delete(id: string): Promise<void> {
    await prisma.todo.delete({ where: { id } })
  }
}

export const todoRepo: TodoRepo = new PrismaTodoRepo()