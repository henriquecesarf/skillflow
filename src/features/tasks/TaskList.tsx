import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { deleteTask, fetchTasks, updateTask } from '../../api/tasks';
import { fetchUsers } from '../../api/users';
import { Spinner } from '../../components/ui';
import type { Task } from '../../types/task';
import { TaskCard } from './TaskCard';
import './TaskList.css';

export function TaskList() {
  const queryClient = useQueryClient();

  const tasksQuery = useQuery({
    queryKey: ['tasks'],
    queryFn: fetchTasks,
  });

  const usersQuery = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: Task['status'] }) =>
      updateTask(id, { status }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tasks'] }),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTask,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tasks'] }),
  });

  if (tasksQuery.isLoading || usersQuery.isLoading) {
    return (
      <div className="task-list__loading">
        <Spinner />
      </div>
    );
  }

  if (tasksQuery.isError) {
    return (
      <p className="task-list__error" role="alert">
        Não foi possível carregar as tarefas. Verifique se a API está rodando.
      </p>
    );
  }

  const usersById = new Map(usersQuery.data?.map((user) => [user.id, user]) ?? []);
  const tasks = tasksQuery.data ?? [];

  if (tasks.length === 0) {
    return <p className="task-list__empty">Nenhuma tarefa cadastrada ainda.</p>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          assignee={task.assigneeId ? usersById.get(task.assigneeId) : undefined}
          onStatusChange={(status) => updateMutation.mutate({ id: task.id, status })}
          onDelete={() => deleteMutation.mutate(task.id)}
        />
      ))}
    </div>
  );
}
