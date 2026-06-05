import { Card } from '../components/ui';
import { UserList } from '../features/users/UserList';

export function UsersPage() {
  return (
    <Card title="Usuários" description="Dados consumidos da API REST pública JSONPlaceholder">
      <UserList />
    </Card>
  );
}
