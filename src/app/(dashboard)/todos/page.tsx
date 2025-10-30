import { todoRepo } from "../../../features/todos/repo/prisma.todo.repo"
import { TodoForm } from "../../../features/todos/components/todo-form"
import { TodoList } from "../../../features/todos/components/todo-list"

export default async function Page() {
  const todos = await todoRepo.findAll()
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Todos</h1>
      <TodoForm />
      <TodoList todos={todos} />
    </div>
  )
}