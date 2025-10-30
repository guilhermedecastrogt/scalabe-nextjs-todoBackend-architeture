import { Todo } from "../domain/todo"

export interface TodoRepo {
  findAll(): Promise<Todo[]>
  create(title: string): Promise<Todo>
  setDone(id: string, done: boolean): Promise<Todo>
  delete(id: string): Promise<void>
}