import { useQuery } from '@tanstack/react-query';
import { fetchTasks } from '../api/tasks';
import { fetchUsers } from '../api/users';
import { Card } from '../components/ui';
import './DashboardPage.css';

const skills = [
  'TypeScript & ES6+',
  'React Query & Zustand',
  'React Router & Vite',
  'REST APIs',
  'Vitest & Cypress',
  'ESLint, Prettier, Husky',
];

export function DashboardPage() {
  const tasksQuery = useQuery({ queryKey: ['tasks'], queryFn: fetchTasks });
  const usersQuery = useQuery({ queryKey: ['users'], queryFn: fetchUsers });

  const tasks = tasksQuery.data ?? [];
  const doneTasks = tasks.filter((task) => task.status === 'done').length;
  const inProgressTasks = tasks.filter((task) => task.status === 'in_progress').length;

  return (
    <div className="dashboard">
      <section className="dashboard__hero">
        <h1>SkillFlow Dashboard</h1>
        <p>
          Projeto de portfólio com arquitetura frontend moderna, consumo de APIs REST e ferramentas
          de qualidade de código.
        </p>
      </section>

      <section className="dashboard__stats">
        <Card title="Tarefas" className="dashboard__stat-card">
          <p className="dashboard__stat-value">{tasks.length}</p>
          <p className="dashboard__stat-label">Total cadastradas</p>
        </Card>
        <Card title="Em progresso" className="dashboard__stat-card">
          <p className="dashboard__stat-value">{inProgressTasks}</p>
          <p className="dashboard__stat-label">Ativas agora</p>
        </Card>
        <Card title="Concluídas" className="dashboard__stat-card">
          <p className="dashboard__stat-value">{doneTasks}</p>
          <p className="dashboard__stat-label">Finalizadas</p>
        </Card>
        <Card title="Usuários" className="dashboard__stat-card">
          <p className="dashboard__stat-value">{usersQuery.data?.length ?? '—'}</p>
          <p className="dashboard__stat-label">Via JSONPlaceholder</p>
        </Card>
      </section>

      <Card title="Stack demonstrada" description="Tecnologias cobertas neste projeto">
        <ul className="dashboard__skills">
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
