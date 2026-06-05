import axios from 'axios';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { login } from '../../api/auth';
import { useAuthStore } from '../../store/authStore';
import { Button, Card, Input } from '../../components/ui';
import type { LoginCredentials } from '../../types/auth';
import './LoginForm.css';

const DEMO_CREDENTIALS = {
  email: 'admin@skillflow.dev',
  password: 'admin123',
};

export function LoginForm() {
  const navigate = useNavigate();
  const authLogin = useAuthStore((state) => state.login);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginCredentials>({
    defaultValues: DEMO_CREDENTIALS,
  });

  const mutation = useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      authLogin(data.token, data.user);
      navigate('/');
    },
    onError: (error) => {
      const isNetworkError = axios.isAxiosError(error) && !error.response;
      setError('root', {
        message: isNetworkError
          ? 'API indisponível. Inicie o servidor com: yarn dev (na raiz do projeto).'
          : 'Credenciais inválidas. Tente novamente.',
      });
    },
  });

  const onSubmit = handleSubmit((data) => mutation.mutate(data));

  return (
    <Card title="Entrar no SkillFlow" description="Use as credenciais de demonstração abaixo.">
      <form className="login-form" onSubmit={onSubmit} noValidate>
        <Input
          label="E-mail"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email', {
            required: 'E-mail é obrigatório',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Informe um e-mail válido',
            },
          })}
        />
        <Input
          label="Senha"
          type="password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register('password', {
            required: 'Senha é obrigatória',
            minLength: { value: 6, message: 'Mínimo de 6 caracteres' },
          })}
        />
        {errors.root?.message ? (
          <p className="login-form__error" role="alert">
            {errors.root.message}
          </p>
        ) : null}
        <Button type="submit" isLoading={mutation.isPending} className="login-form__submit">
          Acessar dashboard
        </Button>
        <p className="login-form__hint">
          Demo: <code>{DEMO_CREDENTIALS.email}</code> / <code>{DEMO_CREDENTIALS.password}</code>
        </p>
      </form>
    </Card>
  );
}
