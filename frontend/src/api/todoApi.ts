import axios from "axios";
import type { Todo, CreateTodoRequest, UpdateTodoRequest } from "@/types/todo";

const API_BASE_URL = "http://localhost:8080/api";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const todoApi = {
  getAllTodos: async (): Promise<Todo[]> => {
    const response = await apiClient.get<Todo[]>("/todos");
    return response.data;
  },

  createTodo: async (todo: CreateTodoRequest): Promise<Todo> => {
    const response = await apiClient.post<Todo>("/todos", todo);
    return response.data;
  },

  updateTodo: async (id: number, todo: UpdateTodoRequest): Promise<Todo> => {
    const response = await apiClient.put<Todo>(`/todos/${id}`, todo);
    return response.data;
  },

  deleteTodo: async (id: number): Promise<void> => {
    await apiClient.delete(`/todos/${id}`);
  },
};
