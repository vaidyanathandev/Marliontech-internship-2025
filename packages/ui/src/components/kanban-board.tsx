'use client';

import * as React from 'react';
import { MoreHorizontal, Plus, Calendar, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from './card';
import { Button } from './button';
import { Badge } from './badge';

export interface KanbanTask {
  id: string;
  title: string;
  description?: string;
  status: string;
  priority?: 'low' | 'medium' | 'high';
  dueDate?: Date;
  assignee?: string;
  tags?: string[];
}

export interface KanbanColumn {
  id: string;
  title: string;
  tasks: KanbanTask[];
  color?: string;
}

interface KanbanBoardProps {
  columns: KanbanColumn[];
  onTaskMove?: (taskId: string, fromColumn: string, toColumn: string) => void;
  onTaskClick?: (task: KanbanTask) => void;
  onAddTask?: (columnId: string) => void;
  className?: string;
  readOnly?: boolean;
}

export function KanbanBoard({
  columns,
  onTaskMove,
  onTaskClick,
  onAddTask,
  className,
  readOnly = false,
}: KanbanBoardProps) {
  const [draggedTask, setDraggedTask] = React.useState<{
    task: KanbanTask;
    columnId: string;
  } | null>(null);

  const handleDragStart = (task: KanbanTask, columnId: string) => {
    if (readOnly) return;
    setDraggedTask({ task, columnId });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (targetColumnId: string) => {
    if (draggedTask && draggedTask.columnId !== targetColumnId) {
      onTaskMove?.(draggedTask.task.id, draggedTask.columnId, targetColumnId);
    }
    setDraggedTask(null);
  };

  const getPriorityColor = (priority?: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'low':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default:
        return '';
    }
  };

  return (
    <div className={cn('flex gap-4 overflow-x-auto pb-4', className)}>
      {columns.map((column) => (
        <div
          key={column.id}
          className="flex w-80 flex-shrink-0 flex-col rounded-lg bg-muted/50"
          onDragOver={handleDragOver}
          onDrop={() => handleDrop(column.id)}
        >
          {/* Column Header */}
          <div className="flex items-center justify-between p-3">
            <div className="flex items-center gap-2">
              {column.color && (
                <div
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: column.color }}
                />
              )}
              <h3 className="font-semibold">{column.title}</h3>
              <Badge variant="secondary" className="ml-1">
                {column.tasks.length}
              </Badge>
            </div>
            {!readOnly && onAddTask && (
              <Button
                size="icon"
                variant="ghost"
                className="h-6 w-6"
                onClick={() => onAddTask(column.id)}
              >
                <Plus className="h-4 w-4" />
              </Button>
            )}
          </div>

          {/* Tasks */}
          <div className="flex flex-1 flex-col gap-2 p-2">
            {column.tasks.map((task) => (
              <Card
                key={task.id}
                className={cn(
                  'cursor-pointer transition-all hover:shadow-md',
                  draggedTask?.task.id === task.id && 'opacity-50'
                )}
                draggable={!readOnly}
                onDragStart={() => handleDragStart(task, column.id)}
                onClick={() => onTaskClick?.(task)}
              >
                <CardContent className="p-3">
                  <div className="mb-2 flex items-start justify-between">
                    <h4 className="font-medium text-sm">{task.title}</h4>
                    {!readOnly && (
                      <Button size="icon" variant="ghost" className="h-6 w-6">
                        <MoreHorizontal className="h-3 w-3" />
                      </Button>
                    )}
                  </div>

                  {task.description && (
                    <p className="mb-2 text-xs text-muted-foreground line-clamp-2">
                      {task.description}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-2">
                    {task.priority && (
                      <Badge
                        variant="outline"
                        className={cn('text-xs', getPriorityColor(task.priority))}
                      >
                        {task.priority}
                      </Badge>
                    )}

                    {task.tags?.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {task.dueDate && (
                    <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      {new Date(task.dueDate).toLocaleDateString()}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}

            {column.tasks.length === 0 && (
              <div className="flex flex-1 items-center justify-center rounded-lg border-2 border-dashed p-4 text-sm text-muted-foreground">
                No tasks
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

// Simple checklist variant for milestones
interface ChecklistItem {
  id: string;
  title: string;
  completed: boolean;
  description?: string;
}

interface ChecklistProps {
  items: ChecklistItem[];
  onToggle?: (id: string, completed: boolean) => void;
  className?: string;
  readOnly?: boolean;
}

export function Checklist({ items, onToggle, className, readOnly = false }: ChecklistProps) {
  return (
    <div className={cn('space-y-2', className)}>
      {items.map((item) => (
        <div
          key={item.id}
          className={cn(
            'flex items-start gap-3 rounded-lg border p-3 transition-colors',
            item.completed && 'bg-muted'
          )}
        >
          <button
            className={cn(
              'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
              item.completed
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-muted-foreground'
            )}
            onClick={() => !readOnly && onToggle?.(item.id, !item.completed)}
            disabled={readOnly}
          >
            {item.completed && <CheckCircle2 className="h-3 w-3" />}
          </button>
          <div className="flex-1">
            <p
              className={cn(
                'font-medium',
                item.completed && 'line-through text-muted-foreground'
              )}
            >
              {item.title}
            </p>
            {item.description && (
              <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
