import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Pencil, Trash2, Check, X } from "lucide-react";
import type { Todo } from "@/types/todo";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number, completed: boolean) => void;
  onEdit: (id: number, title: string) => void;
  onDelete: (id: number) => void;
  isLoading?: boolean;
}

export function TodoItem({ todo, onToggle, onEdit, onDelete, isLoading }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);

  const handleEdit = () => {
    if (editTitle.trim() && editTitle.trim() !== todo.title) {
      onEdit(todo.id, editTitle.trim());
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setIsEditing(false);
  };

  return (
    <div className="flex items-center gap-3 py-2 group">
      <Checkbox
        checked={todo.completed}
        onCheckedChange={(checked) => onToggle(todo.id, checked as boolean)}
        disabled={isLoading || isEditing}
      />

      {isEditing ? (
        <div className="flex-1 flex gap-2 items-center">
          <Input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="flex-1"
            autoFocus
            onKeyDown={(e) => {
              if (e.key === "Enter") handleEdit();
              if (e.key === "Escape") handleCancel();
            }}
          />
          <Button size="icon-xs" variant="ghost" onClick={handleEdit}>
            <Check className="size-3.5 text-green-600" />
          </Button>
          <Button size="icon-xs" variant="ghost" onClick={handleCancel}>
            <X className="size-3.5 text-red-500" />
          </Button>
        </div>
      ) : (
        <>
          <span
            className={`flex-1 text-sm transition-all ${
              todo.completed
                ? "line-through text-muted-foreground"
                : "text-foreground"
            }`}
          >
            {todo.title}
          </span>
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              size="icon-xs"
              variant="ghost"
              onClick={() => setIsEditing(true)}
              disabled={isLoading || todo.completed}
            >
              <Pencil className="size-3.5" />
            </Button>
            <Button
              size="icon-xs"
              variant="ghost"
              onClick={() => onDelete(todo.id)}
              disabled={isLoading}
            >
              <Trash2 className="size-3.5 text-red-500" />
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
