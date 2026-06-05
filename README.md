# SkillFlow — Frontend Skills Showcase

Projeto de portfólio para demonstrar habilidades em desenvolvimento frontend moderno. Inclui dashboard com autenticação, CRUD de tarefas, listagem de usuários via API REST e configuração completa de qualidade de código.

## Stack demonstrada

| Categoria          | Tecnologias                                     |
| ------------------ | ----------------------------------------------- |
| Core               | TypeScript, ES6+, React 19, Vite                |
| Estado & dados     | React Query, Zustand, Axios                     |
| Roteamento & forms | React Router, React Hook Form                   |
| Testes             | Vitest, Testing Library, Cypress                |
| Qualidade          | ESLint, Prettier, Stylelint, Husky, lint-staged |
| DevOps             | SonarQube, Docker, Nginx, Grafana, Prometheus   |
| Backend            | Node.js + Express (API mock)                    |

## Funcionalidades

- Login com validação de formulário (React Hook Form)
- Dashboard com métricas em tempo real
- CRUD de tarefas via API REST local
- Listagem de usuários (JSONPlaceholder)
- Tema claro/escuro persistido (Zustand)
- Design system com tokens CSS e componentes reutilizáveis
- Rotas protegidas com React Router

## Pré-requisitos

- Node.js 20+
- npm 10+

## Como rodar

```bash
# Instalar dependências
npm install
npm --prefix server install

# Copiar variáveis de ambiente
cp .env.example .env

# Subir API + frontend juntos
npm run dev:all
```

Acesse:

- Frontend: http://localhost:5173
- API: http://localhost:3001/api/health

### Credenciais de demo

- **E-mail:** `admin@skillflow.dev`
- **Senha:** `admin123`

## Scripts

| Comando                 | Descrição                        |
| ----------------------- | -------------------------------- |
| `npm run dev`           | Frontend (Vite)                  |
| `npm run dev:api`       | API Node.js                      |
| `npm run dev:all`       | Ambos em paralelo                |
| `npm run build`         | Build de produção                |
| `npm run test`          | Testes unitários (Vitest)        |
| `npm run test:coverage` | Cobertura de testes              |
| `npm run cy:run`        | Testes E2E (Cypress)             |
| `npm run quality`       | Lint + format + stylelint + test |

## Arquitetura

```
src/
├── api/           # Clientes HTTP e endpoints
├── components/    # UI primitives + layout
├── features/      # Módulos por domínio
├── pages/         # Rotas/páginas
├── store/         # Estado global (Zustand)
├── styles/        # Tokens e estilos globais
└── types/         # Tipagens TypeScript
```

## Git workflow (GitFlow)

- `main` — código estável em produção
- `develop` — integração de features
- `feature/*` — novas funcionalidades
- `fix/*` — correções

Hooks de pre-commit executam ESLint, Prettier e Stylelint via Husky + lint-staged.

## SonarQube

```bash
npm run test:coverage
sonar-scanner -Dproject.settings=sonar-project.properties
```

## Docker (Nginx + API + Grafana)

```bash
cd docker
docker compose up --build
```

- App: http://localhost:8080
- Grafana: http://localhost:3000 (admin/admin)
- Prometheus: http://localhost:9090

## Testes

```bash
# Unitários
npm run test

# E2E (requer app rodando)
npm run dev:all
npm run cy:run
```

## Autor

Projeto criado para demonstração de competências técnicas em vagas de desenvolvedor frontend pleno.

# skillflow
# skillflow
