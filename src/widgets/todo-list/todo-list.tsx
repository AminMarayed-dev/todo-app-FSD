import { useTodosQuery } from "../../entities/todo/model/query";
import TodoItem from "../../entities/todo/ui/todo-item";
import AddTaskForm from "../../features/add-task/ui/add-task-form";

function TodoList() {
  const { data: todos, isError, isLoading } = useTodosQuery();
  if (isLoading) return <div>loading...</div>;
  if (isError) return <div>error...</div>;
  return (
    <div>
      <AddTaskForm />
      {todos?.map((todo) => (
        <TodoItem todo={todo} key={todo.id} />
      ))}
    </div>
  );
}

export default TodoList;
