import { useQuery } from "@tanstack/react-query";
import { getTodos } from "../api/todo";
import type { Todos } from "./todo-model";

export const todoKeys = {
  all: ["todos"] as const,
};

export const useTodosQuery = () => {
  return useQuery<Todos>({
    queryKey: todoKeys.all,
    queryFn: getTodos,
  });
};
