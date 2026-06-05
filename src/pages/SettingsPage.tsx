import { useThemeStore } from '../store/themeStore';
import { Button, Card } from '../components/ui';
import './SettingsPage.css';

export function SettingsPage() {
  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);

  return (
    <div className="settings-page">
      <Card title="Aparência" description="Preferências persistidas com Zustand">
        <div className="settings-page__theme">
          <Button
            variant={theme === 'light' ? 'primary' : 'secondary'}
            onClick={() => setTheme('light')}
          >
            Modo claro
          </Button>
          <Button
            variant={theme === 'dark' ? 'primary' : 'secondary'}
            onClick={() => setTheme('dark')}
          >
            Modo escuro
          </Button>
        </div>
      </Card>

      <Card title="Sobre o projeto" description="Arquitetura e qualidade">
        <ul className="settings-page__list">
          <li>Feature-based folder structure</li>
          <li>Design tokens em CSS custom properties</li>
          <li>Git hooks com Husky + lint-staged</li>
          <li>SonarQube, Docker, Nginx e Grafana configurados</li>
          <li>Testes unitários (Vitest) e E2E (Cypress)</li>
        </ul>
      </Card>
    </div>
  );
}
