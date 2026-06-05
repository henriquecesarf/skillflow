import { useQuery } from '@tanstack/react-query';
import { fetchUsers } from '../../api/users';
import { Card, Spinner } from '../../components/ui';
import './UserList.css';

export function UserList() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  });

  if (isLoading) {
    return (
      <div className="user-list__loading">
        <Spinner />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <p className="user-list__error" role="alert">
        Erro ao carregar usuários da API externa.
      </p>
    );
  }

  return (
    <div className="user-list">
      {data.map((user) => (
        <Card key={user.id} className="user-list__card">
          <div className="user-list__avatar" aria-hidden="true">
            {user.name.charAt(0)}
          </div>
          <div>
            <h3 className="user-list__name">{user.name}</h3>
            <p className="user-list__email">{user.email}</p>
            <p className="user-list__company">{user.company.name}</p>
          </div>
        </Card>
      ))}
    </div>
  );
}
