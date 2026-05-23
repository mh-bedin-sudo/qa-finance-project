# Minhas Finanças

Sistema de controle de gastos residenciais com Clean Architecture.

## Arquitetura

- **Backend**: .NET 9 Web API (Clean Architecture)
- **Application**: `MinhasFinancas.Application` (serviços, DTOs, validações)
- **Domain**: `MinhasFinancas.Domain` (entidades, interfaces, regras de negócio)
- **Infrastructure**: `MinhasFinancas.Infrastructure` (EF Core, repositórios, seed)
- **Frontend**: React com TypeScript (pasta `web/`)
- **Banco de Dados**: SQLite por padrão (configurável)

## Quickstart — Desenvolvimento local

Pré-requisitos:
- Docker & Docker Compose
- .NET 9 SDK (se quiser rodar API local sem containers)
- `bun` (para rodar o frontend localmente sem Docker)

Com Docker (recomendado):

```bash
docker-compose up --build
```

Isso expõe por padrão:
- API: http://localhost:5000 (Swagger UI em `/swagger`)
- Frontend: http://localhost:5173

Rodando apenas a API localmente (sem Docker):

```bash
cd api/MinhasFinancas.API
dotnet build
dotnet run --project MinhasFinancas.API.csproj
```

Rodando o frontend localmente (sem Docker):

```bash
cd web
bun install
bunx vite
```

Gerar migrations (quando alterar modelos):

```powershell
dotnet ef migrations add <Name> --project MinhasFinancas.Infrastructure --startup-project MinhasFinancas.API
```

## Documentação da API

- Swagger/OpenAPI já habilitado. Acesse `http://localhost:5000/swagger` quando a API estiver rodando.
- Endpoints principais estão em `api/MinhasFinancas.API/Controllers`.

## Qualidade de Código / Análise Estática

- Regras de análise .NET estão ativadas via `Directory.Build.props`.
- Para executar análise localmente use `dotnet build` e verifique warnings/errores.
- Arquivo `sonar-project.properties` está no repositório para integração com SonarQube/SonarCloud.

Exemplo (SonarScanner):

```bash
# Assumindo SonarScanner instalado e configurado
sonar-scanner \
	-Dsonar.projectKey=minhas-financas \
	-Dsonar.sources=. \
	-Dsonar.host.url=<SONAR_URL> \
	-Dsonar.login=<TOKEN>
```

## Notas úteis

- Arquivos importantes:
	- API entry: [api/MinhasFinancas.API/Program.cs](api/MinhasFinancas.API/Program.cs#L1)
	- Application services: [api/MinhasFinancas.Application/Services](api/MinhasFinancas.Application/Services)
	- Domain entities: [api/MinhasFinancas.Domain/Entities](api/MinhasFinancas.Domain/Entities)
	- Infrastructure: [api/MinhasFinancas.Infrastructure](api/MinhasFinancas.Infrastructure)
- Para rodar os testes (quando adicionados), veja projetos `*.Tests` (não incluídos ainda).

---
Arquivo de configurações de análise: `Directory.Build.props` e `sonar-project.properties`.

---


# QA Assessment

# Desafio QA - Minhas Finanças

## Objetivo

Executar testes manuais e automatizados na aplicação Minhas Finanças, identificando falhas funcionais, validando regras de negócio e documentando bugs encontrados.

## Tecnologias identificadas

- Frontend: React + TypeScript
- Backend: .NET 9
- Banco: SQLite

## Escopo executado

- Testes manuais UI
- Testes manuais API
- Identificação de bugs
- Observações de melhorias
- Troubleshooting
- Evidências

## Estrutura do projeto

/documentation
	/api-test-cases.md
	/ui-test-cases.md

/Evidencias
	/Api
		/bugs
		/passed
	/UI
		/bugs
		/obs
		/passed
	/automacao	

.gitignore
README.md

## Principais bugs encontrados

- Falha de integração frontend/backend
- APIs retornando HTTP 500 em regras de negócio
- Falha no cadastro de transações

## Ferramentas utilizadas

- Swagger
- DevTools
- Firefox
- Chrome
- VS Code
- Git/GitHub

## Como executar o projeto

### Backend (.NET API)

```bash
cd api/MinhasFinancas.API
dotnet run
```

API disponível em:

```text
http://localhost:5135/swagger
```

### Frontend (React)

```bash
cd web
npm install
npm run dev
```

Frontend disponível em:

```text
http://localhost:5173
```

### Executar automação Playwright

```bash
cd web
npx playwright test --headed
```

## Automação UI

Automação desenvolvida utilizando:

- Playwright
- TypeScript
- Chromium

### Cenários automatizados

- Validação de bloqueio de categoria sem descrição
- Navegação para tela de Pessoas
- Carregamento da tela de Categorias

### Execução dos testes

```bash
npx playwright test --headed
```

## Observações finais

Durante a execução dos testes foram identificadas falhas funcionais, problemas de integração entre frontend e backend e inconsistências no tratamento de erros da API.

A aplicação não possui mecanismo de autenticação/autorização implementado, permitindo acesso irrestrito às funcionalidades e endpoints da API. Recomenda-se futuramente a implementação de controle de acesso e gerenciamento de usuários para aumento da segurança da aplicação.

Também foram desenvolvidos cenários iniciais de automação UI utilizando Playwright, contemplando validações de navegação e regras de obrigatoriedade de campos.

Todas as evidências, bugs e casos de teste estão documentados neste repositório.
