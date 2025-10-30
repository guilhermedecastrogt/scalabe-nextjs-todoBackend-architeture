import { createTodo } from "../actions/todo.actions"
import Button from "../../../ui/button"

export function TodoForm() {
  return (
    <form action={createTodo} className="flex items-center gap-2">
      <input type="text" name="title" placeholder="Add a todo" className="border rounded px-3 py-2 flex-1" />
      <Button type="submit">Add</Button>
    </form>
  )
}