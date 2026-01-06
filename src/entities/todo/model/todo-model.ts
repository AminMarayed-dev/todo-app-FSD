export type TodoItem = {
  id: string;
  title: string;
  completed: boolean;
  due_date: string;
};

export type Todos = TodoItem[];
