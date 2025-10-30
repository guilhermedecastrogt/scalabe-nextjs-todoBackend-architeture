import { Todo } from "../domain/todo"
import { setTodoDone, deleteTodo } from "../actions/todo.actions"
import Button from "../../../ui/button"

export function TodoList({ todos }: { todos: Todo[] }) {
  return (
    <ul className="space-y-2">
      {todos.map(todo => (
        <li key={todo.id} className="flex items-center gap-2">
          <form action={setTodoDone}>
            <input type="hidden" name="id" value={todo.id} />
            <input type="hidden" name="done" value={todo.done ? "false" : "true"} />
            <Button type="submit" variant="ghost">{todo.done ? "Undo" : "Done"}</Button>
          </form>
          <span className={todo.done ? "line-through text-gray-500" : ""}>{todo.title}</span>
          <form action={deleteTodo} className="ml-auto">
            <input type="hidden" name="id" value={todo.id} />
            <Button type="submit" variant="danger">Delete</Button>
          </form>
        </li>
      ))}
    </ul>
  )
}