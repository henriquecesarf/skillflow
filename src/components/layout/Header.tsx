import { useAuthStore } from '../../store/authStore';
import { useThemeStore } from '../../store/themeStore';
import { Button } from '../ui';
import './Header.css';

export function Header() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  return (
    <header className="header">
      <div>
        <p className="header__greeting">Olá, {user?.name ?? 'visitante'}</p>
        <p className="header__subtitle">Dashboard de demonstração de skills frontend</p>
      </div>
      <div className="header__actions">
        <Button variant="ghost" size="sm" onClick={toggleTheme} aria-label="Alternar tema">
          {theme === 'light' ? 'Modo escuro' : 'Modo claro'}
        </Button>
        <Button variant="secondary" size="sm" onClick={logout}>
          Sair
        </Button>
      </div>
    </header>
  );
}
