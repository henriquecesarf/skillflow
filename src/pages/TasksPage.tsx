import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createTask } from '../api/tasks';
import { Card } from '../components/ui';
import { TaskForm } from '../features/tasks/TaskForm';
import { TaskList } from '../features/tasks/TaskList';
import type { CreateTaskPayload } from '../types/task';
import './TasksPage.css';

export function TasksPage() {
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: createTask,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tasks'] }),
  });

  const handleCreate = (payload: CreateTaskPayload) => {
    createMutation.mutate(payload);
  };

  return (
    <div className="tasks-page">
      <Card title="Nova tarefa" description="CRUD completo com React Query e React Hook Form">
        <TaskForm onSubmit={handleCreate} isSubmitting={createMutation.isPending} />
      </Card>
      <Card title="Tarefas" description="Gerenciadas pela API Node.js local">
        <TaskList />
      </Card>
    </div>
  );
}
