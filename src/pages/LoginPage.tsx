import { Navigate } from 'react-router-dom';
import { LoginForm } from '../features/auth/LoginForm';
import { selectIsAuthenticated, useAuthStore } from '../store/authStore';
import './LoginPage.css';

export function LoginPage() {
  const isAuthenticated = useAuthStore(selectIsAuthenticated);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="login-page">
      <div className="login-page__content">
        <div className="login-page__intro">
          <h1>SkillFlow</h1>
          <p>Demonstração de habilidades em React, TypeScript e ecossistema frontend moderno.</p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
