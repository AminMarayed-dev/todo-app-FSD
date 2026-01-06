export type TodoItem = {
  id: string;
  title: string;
  status: "completed" | "uncompleted";
  dueDate: string;
};

export type Todo = TodoItem[];
