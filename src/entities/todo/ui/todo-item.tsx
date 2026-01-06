import type { TodoItem } from "../model/todo-model";

function TodoItem({ todo }: { todo: TodoItem }) {
  return (
    <section>
      <div className="flex items-center justify-between">
        <h3>{todo.title}</h3>
        <p>{todo.dueDate}</p>
        <p>{todo.status}</p>
      </div>
    </section>
  );
}

export default TodoItem;
