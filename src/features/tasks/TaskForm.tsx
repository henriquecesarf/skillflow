import { useForm } from 'react-hook-form';
import { useQuery } from '@tanstack/react-query';
import { fetchUsers } from '../../api/users';
import { Button, Input } from '../../components/ui';
import type { CreateTaskPayload } from '../../types/task';
import './TaskForm.css';

interface TaskFormProps {
  onSubmit: (payload: CreateTaskPayload) => void;
  isSubmitting?: boolean;
}

export function TaskForm({ onSubmit, isSubmitting = false }: TaskFormProps) {
  const { data: users = [] } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateTaskPayload>({
    defaultValues: {
      title: '',
      description: '',
      status: 'pending',
      priority: 'medium',
      assigneeId: null,
    },
  });

  const submit = handleSubmit((data) => {
    onSubmit({
      ...data,
      assigneeId: data.assigneeId ? Number(data.assigneeId) : null,
    });
    reset();
  });

  return (
    <form className="task-form" onSubmit={submit}>
      <Input
        label="Título"
        error={errors.title?.message}
        {...register('title', { required: 'Título é obrigatório' })}
      />
      <div className="task-form__field">
        <label className="task-form__label" htmlFor="description">
          Descrição
        </label>
        <textarea
          id="description"
          className="task-form__textarea"
          rows={3}
          {...register('description', { required: 'Descrição é obrigatória' })}
        />
        {errors.description?.message ? (
          <span className="task-form__error">{errors.description.message}</span>
        ) : null}
      </div>
      <div className="task-form__row">
        <div className="task-form__field">
          <label className="task-form__label" htmlFor="status">
            Status
          </label>
          <select id="status" className="task-form__select" {...register('status')}>
            <option value="pending">Pendente</option>
            <option value="in_progress">Em progresso</option>
            <option value="done">Concluída</option>
          </select>
        </div>
        <div className="task-form__field">
          <label className="task-form__label" htmlFor="priority">
            Prioridade
          </label>
          <select id="priority" className="task-form__select" {...register('priority')}>
            <option value="low">Baixa</option>
            <option value="medium">Média</option>
            <option value="high">Alta</option>
          </select>
        </div>
        <div className="task-form__field">
          <label className="task-form__label" htmlFor="assigneeId">
            Responsável
          </label>
          <select id="assigneeId" className="task-form__select" {...register('assigneeId')}>
            <option value="">Nenhum</option>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <Button type="submit" isLoading={isSubmitting}>
        Criar tarefa
      </Button>
    </form>
  );
}
