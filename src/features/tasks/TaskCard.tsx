import { Badge, Button } from '../../components/ui';
import { formatDate } from '../../utils/formatDate';
import type { Task } from '../../types/task';
import type { User } from '../../types/user';
import './TaskCard.css';

interface TaskCardProps {
  task: Task;
  assignee?: User;
  onStatusChange: (status: Task['status']) => void;
  onDelete: () => void;
}

const statusLabels: Record<Task['status'], string> = {
  pending: 'Pendente',
  in_progress: 'Em progresso',
  done: 'Concluída',
};

const priorityVariant: Record<Task['priority'], 'default' | 'warning' | 'danger'> = {
  low: 'default',
  medium: 'warning',
  high: 'danger',
};

export function TaskCard({ task, assignee, onStatusChange, onDelete }: TaskCardProps) {
  return (
    <article className="task-card">
      <div className="task-card__header">
        <div>
          <h3 className="task-card__title">{task.title}</h3>
          <p className="task-card__meta">
            {assignee ? assignee.name : 'Sem responsável'} · {formatDate(task.updatedAt)}
          </p>
        </div>
        <Badge variant={priorityVariant[task.priority]}>{task.priority}</Badge>
      </div>
      <p className="task-card__description">{task.description}</p>
      <div className="task-card__footer">
        <select
          className="task-card__select"
          value={task.status}
          onChange={(event) => onStatusChange(event.target.value as Task['status'])}
          aria-label={`Status da tarefa ${task.title}`}
        >
          {Object.entries(statusLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <Button variant="danger" size="sm" onClick={onDelete}>
          Excluir
        </Button>
      </div>
    </article>
  );
}
