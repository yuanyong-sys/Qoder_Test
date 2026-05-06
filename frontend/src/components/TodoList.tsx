import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TodoItem } from "./TodoItem";
import type { Todo } from "@/types/todo";

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: number, completed: boolean) => void;
  onEdit: (id: number, title: string) => void;
  onDelete: (id: number) => void;
  isLoading?: boolean;
}

export function TodoList({ todos, onToggle, onEdit, onDelete, isLoading }: TodoListProps) {
  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>任务列表</span>
          <span className="text-sm font-normal text-muted-foreground">
            {completedCount} / {todos.length} 已完成
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {todos.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            暂无任务，添加一个新任务吧！
          </div>
        ) : (
          <div className="divide-y divide-border">
            {todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={onToggle}
                onEdit={onEdit}
                onDelete={onDelete}
                isLoading={isLoading}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
