import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AddTodo } from "@/components/AddTodo";
import { TodoList } from "@/components/TodoList";
import { todoApi } from "@/api/todoApi";
import type { Todo } from "@/types/todo";
import { ListTodo } from "lucide-react";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await todoApi.getAllTodos();
      setTodos(data);
    } catch (err) {
      setError("获取任务列表失败，请检查后端服务是否启动");
      console.error("Failed to fetch todos:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const handleAdd = async (title: string) => {
    try {
      setLoading(true);
      setError(null);
      const newTodo = await todoApi.createTodo({ title });
      setTodos((prev) => [newTodo, ...prev]);
    } catch (err) {
      setError("添加任务失败");
      console.error("Failed to add todo:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = async (id: number, completed: boolean) => {
    try {
      setLoading(true);
      setError(null);
      const updated = await todoApi.updateTodo(id, { completed });
      setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
    } catch (err) {
      setError("更新任务状态失败");
      console.error("Failed to toggle todo:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = async (id: number, title: string) => {
    try {
      setLoading(true);
      setError(null);
      const updated = await todoApi.updateTodo(id, { title });
      setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
    } catch (err) {
      setError("编辑任务失败");
      console.error("Failed to edit todo:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      setLoading(true);
      setError(null);
      await todoApi.deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError("删除任务失败");
      console.error("Failed to delete todo:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2">
            <ListTodo className="size-8 text-primary" />
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Todo List
            </h1>
          </div>
          <p className="text-muted-foreground">管理你的每日任务</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">添加新任务</CardTitle>
          </CardHeader>
          <CardContent>
            <AddTodo onAdd={handleAdd} isLoading={loading} />
          </CardContent>
        </Card>

        {error && (
          <div className="rounded-lg border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {error}
          </div>
        )}

        <TodoList
          todos={todos}
          onToggle={handleToggle}
          onEdit={handleEdit}
          onDelete={handleDelete}
          isLoading={loading}
        />
      </div>
    </div>
  );
}

export default App;
