import type { TodoItem } from "../model/todo-model";

function TodoItem({ todo }: { todo: TodoItem }) {
  return (
    <section>
      <div className="flex items-center justify-between">
        <h3>{todo.title}</h3>
        <p>{todo.due_date}</p>
        <p>{todo.completed}</p>
      </div>
    </section>
  );
}

export default TodoItem;
