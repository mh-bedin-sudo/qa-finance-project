# Casos de Teste - API

## API-001 - Criar pessoa maior de idade

### Objetivo
Validar criação de pessoa maior de idade pela API.

### Endpoint
POST /api/v1/Pessoas

### Payload
```json
{
  "nome": "Diego Santos",
  "dataNascimento": "1988-12-21"
}
```
### Response
```json
{
  "id": "019e4d90-7001-75e5-a82c-047df46c0a11",
  "nome": "Diego Santos",
  "dataNascimento": "1988-12-21T00:00:00",
  "idade": 37
}
```
### Passos
1. Acessar Swagger da aplicação
2. Executar endpoint POST de Pessoas
3. Informar payload válido
4. Executar requisição

### Resultado esperado
API deve cadastrar pessoa com sucesso retornando status 201 (Created).

### Resultado obtido
Pessoa cadastrada com sucesso via API, que retornou status 201 (Created).

### Status
Passed

### Evidência
Print salvo na pasta /evidencias/API/

---

## API-002 - Criar pessoa menor de idade

### Objetivo
Validar criação de pessoa menor de idade pela API.

### Endpoint
POST /api/v1/Pessoas

### Payload
```json
{
  "nome": "Pedro Souza",
  "dataNascimento": "2012-08-15"
}
```
### Response
```json
{
  "id": "019e4d88-3e8b-70bc-abc7-7d0596cb109c",
  "nome": "Pedro Souza",
  "dataNascimento": "2012-08-15T00:00:00",
  "idade": 13
}
```
### Passos
1. Executar endpoint POST de Pessoas
2. Informar payload válido
3. Executar requisição

### Resultado esperado
API deve cadastrar menor de idade com sucesso retornando status 201 (Created).

### Resultado obtido
Pessoa menor de idade cadastrada com sucesso via API, que retornou status 201 (Created).

### Status
Passed

### Evidência
Print salvo na pasta /evidencias/API/

---

## API-003 - Criar categoria para receitas

### Objetivo
Validar criação de categoria com a finalidade de receita.

### Endpoint
POST /api/v1/Categorias

### Payload
```json
{
  "descricao": "salário",
  "finalidade": 1
}
```
### Response
```Json
{
  "id": "019e4d99-82f4-7e9e-ae11-da659c66615e",
  "descricao": "salário",
  "finalidade": 1
}

```
### Passos
1. Executar endpoint POST de Categoria
2. Informar payload válido
3. Executar requisição
### Resultado esperado
API deve criar uma categoria para receitas e retornar status 201 (created).

### Resultado obtido
API Criou uma categoria para receitas e retornou status 201 (created).

### Status
Passed

### Evidência
Print salvo na pasta /evidencias/API/

---

## API-004 - Bloquear receita para menor de idade

### Objetivo
Validar regra de negócio que impede menores de idade de possuir receitas.

### Endpoint
POST /api/v1/Transacoes

### Pré-requisito
Pessoa menor de idade cadastrada.

### Payload
```Json
{
  "descricao": "Salário",
  "valor": 1000,
  "tipo": 1,
  "categoriaId": "019e4d99-82f4-7e9e-ae11-da659c66615e",
  "pessoaId": "019e4d88-3e8b-70bc-abc7-7d0596cb109c",
  "data": "2026-05-22T13:40:21.377Z"
}
```

### Response
```Json
{
  "StatusCode": 500,
  "Message": "Ocorreu um erro interno no servidor.",
  "Detailed": "Menores de 18 anos não podem registrar receitas."
}
```
### Passos
1. Executar endpoint POST de Transações
2. Informar menor de idade como responsável
3. Informar transação do tipo Receita
4. Executar requisição

### Resultado esperado
API deve bloquear operação retornando erro de validação de regra de negócio.

### Resultado obtido
API bloqueou operação, porém retornou status 500 (Internal Server Error) ao invés de um erro de validação apropriado.

### Status
Failed

### Evidência
Print salvo na pasta /evidencias/API/

---

## API-005 - Criar transação com dados válidos

### Objetivo
Validar criação de transação com dados válidos

### Endpoint
POST /api/v1/Transacoes

### Pré-requisito
Existir pessoa e categoria previamente cadastrados.

### Payload
```json
{
  "descricao": "Salário",
  "valor": 5000,
  "tipo": 1,
  "categoriaId": "019e4d99-82f4-7e9e-ae11-da659c66615e",
  "pessoaId": "019e4d90-7001-75e5-a82c-047df46c0a11",
  "data": "2026-05-22T14:40:21.377Z"
}
```

### Response
```json
{
  "StatusCode": 500,
  "Message": "Ocorreu um erro interno no servidor.",
  "Detailed": "An error occurred while saving the entity changes. See the inner exception for details."
}
```

### Passos
1. Executar endpoint POST de Transações
2. Inserir um payload com dados válidos
3. Executar requisição

### Resultado esperado
API deve criar a transação com sucesso apresentando o status 201 (created).

### Resultado obtido
API retornou status 500 (Internal Server Error) e não criou a transação.

### Status
Failed

### Evidência
Print salvo na pasta /Evidencias/API/bugs/

---

## API-006 - Validar categoria incompatível com tipo da transação

### Objetivo
Validar regra de negócio de compatibilidade entre categoria e tipo da transação.

### Endpoint
POST /api/v1/Transacoes

### Pré-requisito
Categoria configurada apenas para Despesa.

### Payload
```json
{
  "descricao": "Salário",
  "valor": 1000,
  "tipo": 0,
  "categoriaId": "019e4d99-82f4-7e9e-ae11-da659c66615e",
  "pessoaId": "019e4d90-7001-75e5-a82c-047df46c0a11",
  "data": "2026-05-22T14:40:21.377Z"
}
```

### Response
```json
{
  "StatusCode": 500,
  "Message": "Ocorreu um erro interno no servidor.",
  "Detailed": "Não é possível registrar despesa em categoria de receita."
}
```

### Passos
1. Executar endpoint POST de Transações
2. Informar categoria do tipo Despesa
3. Tentar cadastrar transação do tipo Receita
4. Executar requisição

### Resultado esperado
API deve bloquear operação retornando erro de validação de regra de negócio.

### Resultado obtido
API bloqueou operação, porém retornou status 500 (Internal Server Error) ao invés de um erro de validação apropriado.

### Status
Failed

### Evidência
Print salvo na pasta /Evidencias/API/bugs/

---

## API-007 - Exclusão em cascata de transações ao remover pessoa

### Objetivo
Validar exclusão automática de transações vinculadas ao excluir pessoa.

### Endpoint
DELETE /api/v1/Pessoas/{id}

### Pré-requisito
Pessoa com transações cadastradas.

### Passos
1. Cadastrar pessoa
2. Cadastrar transações vinculadas
3. Excluir pessoa
4. Consultar transações relacionadas

### Resultado esperado
Transações vinculadas devem ser removidas automaticamente.

### Resultado obtido
Não executado até o momento.

### Status
Blocked

### Evidência
Pendente

## API-008 - Consultar lista de pessoas

### Objetivo
Validar consulta de pessoas cadastradas pela API.

### Endpoint
GET /api/v1/Pessoas

### Curl
curl -X 'GET' \
  'http://localhost:5135/api/v1/Pessoas?page=1&pageSize=20' \
  -H 'accept: text/plain'

### Response
```json
{
  "items": [
    {
      "id": "019e4d90-7001-75e5-a82c-047df46c0a11",
      "nome": "Diego Santos",
      "dataNascimento": "1988-12-21T00:00:00",
      "idade": 37
    },
    {
      "id": "a511cfb5-47b4-4269-8510-f14eded9e358",
      "nome": "João Silva",
      "dataNascimento": "1990-01-01T00:00:00",
      "idade": 36
    },
    {
      "id": "adda3679-1e22-4c3f-8c34-a7cf9d69619b",
      "nome": "Maria Santos",
      "dataNascimento": "1985-05-15T00:00:00",
      "idade": 41
    },
    {
      "id": "019e487a-1849-72d9-bb10-3cfab2b17fbd",
      "nome": "Matheus Henrique Bedin",
      "dataNascimento": "1987-03-14T00:00:00",
      "idade": 39
    },
    {
      "id": "84405347-9459-4d02-8109-5b458778244b",
      "nome": "Pedro Oliveira",
      "dataNascimento": "2010-10-20T00:00:00",
      "idade": 15
    },
    {
      "id": "019e4d88-3e8b-70bc-abc7-7d0596cb109c",
      "nome": "Pedro Souza",
      "dataNascimento": "2012-08-15T00:00:00",
      "idade": 13
    },
    {
      "id": "019e4d8f-f779-7b66-bfd2-f6019ceae259",
      "nome": "Pedro Souza",
      "dataNascimento": "2012-08-15T00:00:00",
      "idade": 13
    },
    {
      "id": "019e5001-0fe3-7fc6-b0d2-32b9553d8530",
      "nome": "Pedro Souza",
      "dataNascimento": "2012-08-15T00:00:00",
      "idade": 13
    }
  ],
  "totalCount": 8,
  "page": 1,
  "pageSize": 20,
  "totalPages": 1
}
```

### Passos
1. Executar endpoint GET de Pessoas
2. Consultar lista retornada

### Resultado esperado
API deve retornar lista de pessoas cadastradas.

### Resultado obtido
Lista retornada com sucesso.

### Status
Passed

### Evidência
Print salvo na pasta /evidencias/API/

---

## API-009 - Excluir Pessoas

### Objetivo
Validar exclusão de pessoas cadastradas.

### Endpoint
DELETE /api/v1/Pessoas

### Payload
curl -X 'DELETE' \
  'http://localhost:5135/api/v1/Pessoas/019e4d4c-22b7-728d-a04f-6db702342f23' \
  -H 'accept: */*'

### Response
204	No Content

### Passos
1. Inserir ID de pessoa válido no endpoint DELETE de pessoas
1. Executar a API
2. Consultar response da API
4. Validar a exclusão na lista de pessoas

### Resultado esperado
API deve excluir a pessoa com o ID informado.

### Resultado obtido
API efetuou a exclusão da pessoa com o ID informado.

### Status
Passed

### Evidência
Print salvo na pasta /evidencias/API/

---

## API-010 - Consultar lista de categorias

### Objetivo
Validar consulta de categorias cadastradas pela API.

### Endpoint
GET /api/v1/Categorias

### Curl
curl -X 'GET' \
  'http://localhost:5135/api/v1/Categorias?page=1&pageSize=5' \
  -H 'accept: text/plain'

### Response 
```json
{
  "items": [
    {
      "id": "3938c420-b62f-4b2d-8153-a3302697eb38",
      "descricao": "Alimentação",
      "finalidade": 0
    },
    {
      "id": "5c571501-42b8-4041-9339-38be43c3370c",
      "descricao": "Freelance",
      "finalidade": 1
    },
    {
      "id": "fa70ba8a-09c7-457f-8795-8c449b38cc46",
      "descricao": "Investimentos",
      "finalidade": 2
    },
    {
      "id": "307d861d-0265-4ec6-be71-d94c00dbc6c2",
      "descricao": "Salário",
      "finalidade": 1
    },
    {
      "id": "a520f58f-c4fa-42df-80c1-7d0146028b47",
      "descricao": "Transporte",
      "finalidade": 0
    }
```

### Passos
1. Executar endpoint GET de Categorias
2. Consultar lista retornada

### Resultado esperado
API deve retornar lista de categorias cadastradas.

### Resultado obtido
API retornou lista de categorias cadastradas.

### Status
Passed

### Evidência
Print salvo na pasta /evidencias/api/

---

## API-011 - Consultar resumo financeiro

### Objetivo
Validar retorno das informações do resumo financeiro via API.

### Endpoint
GET /api/v1/Totais/pessoas

### Curl
curl -X 'GET' \
  'http://localhost:5135/api/v1/Totais/pessoas' \
  -H 'accept: text/plain'

### Response
```json
{
  "items": [
    {
      "pessoaId": "84405347-9459-4d02-8109-5b458778244b",
      "nome": "Pedro Oliveira",
      "totalReceitas": 0,
      "totalDespesas": 0,
      "saldo": 0
    },
    {
      "pessoaId": "a511cfb5-47b4-4269-8510-f14eded9e358",
      "nome": "João Silva",
      "totalReceitas": 3000,
      "totalDespesas": 150,
      "saldo": 2850
    },
    {
      "pessoaId": "adda3679-1e22-4c3f-8c34-a7cf9d69619b",
      "nome": "Maria Santos",
      "totalReceitas": 500,
      "totalDespesas": 0,
      "saldo": 500
    },
    {
      "pessoaId": "019e487a-1849-72d9-bb10-3cfab2b17fbd",
      "nome": "Matheus Henrique Bedin",
      "totalReceitas": 0,
      "totalDespesas": 0,
      "saldo": 0
    },
    {
      "pessoaId": "019e4d88-3e8b-70bc-abc7-7d0596cb109c",
      "nome": "Pedro Souza",
      "totalReceitas": 0,
      "totalDespesas": 0,
      "saldo": 0
    },
    {
      "pessoaId": "019e4d8f-f779-7b66-bfd2-f6019ceae259",
      "nome": "Pedro Souza",
      "totalReceitas": 0,
      "totalDespesas": 0,
      "saldo": 0
    },
    {
      "pessoaId": "019e4d90-7001-75e5-a82c-047df46c0a11",
      "nome": "Diego Santos",
      "totalReceitas": 0,
      "totalDespesas": 0,
      "saldo": 0
    },
    {
      "pessoaId": "019e5001-0fe3-7fc6-b0d2-32b9553d8530",
      "nome": "Pedro Souza",
      "totalReceitas": 0,
      "totalDespesas": 0,
      "saldo": 0
    }
  ],
  "totalCount": 8,
  "page": 1,
  "pageSize": 20,
  "totalPages": 1
}
```

### Passos
1. Executar endpoint de Total pessoas
2. Validar retorno das informações financeiras

### Resultado esperado
API deve retornar totais financeiros agrupados por pessoa.

### Resultado obtido
API retornou corretamente totais financeiros agrupados por pessoa.

### Status
Passed

### Evidência
Print salvo na pasta /evidencias/API/

---

# Bugs Encontrados - API

## BUG-API-001 - API retorna status 500 para violação de regra de negócio

### Descrição
Ao tentar cadastrar uma transação do tipo Receita para uma pessoa menor de idade, a API bloqueia corretamente a operação, porém retorna status HTTP 500 (Internal Server Error).

### Regra de negócio envolvida
Menores de 18 anos não podem registrar receitas.

### Resultado Esperado
API deve retornar erro de validação apropriado para regra de negócio, como:
- 400 Bad Request
ou
- 422 Unprocessable Entity

### Resultado Obtido
API retornou:

```json
{
  "StatusCode": 500,
  "Message": "Ocorreu um erro interno no servidor.",
  "Detailed": "Menores de 18 anos não podem registrar receitas."
}
```
### Impacto
A regra de negócio funciona corretamente, porém o tratamento da exceção retorna erro interno de servidor, dificultando interpretação correta por consumidores da API.

### Severidade
Média

### Prioridade
Média

### Evidência
Print salvo na pasta /evidencias/API/bugs

---

## BUG-API-002 - API retorna status 500 para violação de regra de negócio

### Descrição
Ao tentar cadastrar uma transação do tipo Despesa utilizando ID de categoria do tipo Receita, a API bloqueia corretamente a operação, porém retorna status HTTP 500 (Internal Server Error).

### Regra de negócio envolvida
Transações do tipo Despesa(0) não podem ser criadas com categorias diferentes de Despesa.

### Resultado Esperado
API deve retornar erro de validação apropriado para regra de negócio, como:
- 400 Bad Request
ou
- 422 Unprocessable Entity

### Resultado Obtido
API retornou:

```json
{
  "StatusCode": 500,
  "Message": "Ocorreu um erro interno no servidor.",
  "Detailed": "Não é possível registrar despesa em categoria de receita."
}
```
### Impacto
A regra de negócio funciona corretamente, porém o tratamento da exceção retorna erro interno de servidor, dificultando interpretação correta por consumidores da API.

### Severidade
Média

### Prioridade
Média

### Evidência
Print salvo na pasta /evidencias/API/bugs

---

## BUG-API-003 - API retorna status 500 e não cria transação

### Descrição
Ao tentar cadastrar uma transação com dados válidos, a API retorna status HTTP 500 (Internal Server Error).

### Resultado Esperado
API deve retornar status 201 (Created) e criar a transação com sucesso

### Resultado Obtido
API retornou:

```json
{
  "StatusCode": 500,
  "Message": "Ocorreu um erro interno no servidor.",
  "Detailed": "An error occurred while saving the entity changes. See the inner exception for details."
}
```
### Impacto
A indisponibilidade da API do cadastro de transações afeta diretamente a utilização do sistema como um todo, pois trata-se da funcionalidade fim da aplicação. 

### Severidade
Alta

### Prioridade
Crítica

### Evidência
Print salvo na pasta /evidencias/API/bugs


### Ambiente
Linux Mint / React + TypeScript / .NET 9 / SQLite


