# Casos de Teste - UI

## CT-001 - Cadastrar pessoa com dados válidos

### Objetivo
Efetuar cadastro com dados válidos.

### Passos
1. Acessar a tela de Pessoas
2. Clicar em "Adicionar Pessoa"
3. Informar Nome e data de nascimento
4. Clicar em Salvar

### Resultado esperado
Sistema deve cadastrar pessoa com sucesso.

### Resultado obtido
Sistema apresentou erro ao tentar salvar o cadastro.

### Status
Failed

### Evidência
Print salvo na pasta bugs

---

## CT-002 - Visualizar resumo das finanças

### Objetivo
Validar carregamento das informações do Dashboard.

### Passos
1. Acessar a tela de Dashboard
2. Validar a exibição correta do resumo

### Resultado esperado
Sistema deve exibir os campos com os dados de Saldo Atual, Receitas e Despesas mensais, Últimas transações e Resumo mensal por pessoa.

### Resultado obtido
Sistema apresentou erro ao carregar informações de resumo.

### Status
Failed

### Evidência
Print salvo na pasta bugs

---

## CT-003 - Cadastrar categorias válidas

### Objetivo
Validar cadastro de categoria de Receitas/Despesas/Ambos.

### Passos
1. Acessar a tela de Categorias
2. Clicar em "Adicionar Categoria"
3. Preencher a descrição
4. Selecionar a finalidade
5. Clicar em "Salvar"

### Resultado esperado
Sistema deve cadastrar a categoria com sucesso.

### Resultado obtido
Sistema apresentou erro ao salvar a categoria.

### Status
Failed

### Evidência
Print salvo na pasta bugs

---

## CT-004 - Cadastrar categorias sem descrição

### Objetivo
Validar cadastro de categoria de Receitas/Despesas/Ambos sem preencher descrição.

### Passos
1. Acessar a tela de Categorias
2. Clicar em "Adicionar Categoria"
3. Não preencher a descrição
4. Selecionar a finalidade
5. Clicar em "Salvar"

### Resultado esperado
Sistema deve barrar o cadastro da categoria e exibir alerta de descrição obrigatória.

### Resultado obtido
Sistema barrou o cadastro da categoria e exibiu alerta de descrição obrigatória.

### Status
Passed

### Evidência
Print salvo na pasta Evidências

---

## CT-005 - Cadastrar transação sem preencher dados

### Objetivo
Validar cadastro de transação deixando os campos em branco.

### Passos
1. Acessar a tela de Transações
2. Clicar em "Adicionar Transação"
3. Deixar campos em branco
4. Clicar em "Salvar"

### Resultado esperado
Sistema deve barrar o cadastro da transação e exibir alerta de obrigatoriedade de campos em branco.

### Resultado obtido
Sistema barrou o cadastro da transação e exibiu alerta de obrigatoriedade dos campos.

### Status
Passed

### Evidência
Print salvo na pasta Evidências

---


# Bugs e Observações Encontradas

## BUG-001 - Falha de integração no cadastro de pessoas

### Descrição
Ao realizar o cadastro de pessoa pela interface, a aplicação apresenta erro e não conclui a operação.

### Análise Realizada
Durante a investigação, foi identificado que o frontend realiza requisições para:

http://localhost:5000/api/v1.0/pessoas

Porém a API da aplicação estava disponível em:

http://localhost:5135/api/v1/Pessoas

### Impacto
Usuário não consegue cadastrar pessoas, comprometendo o fluxo principal da aplicação.

### Severidade
Alta

### Prioridade
Crítica

### Evidência
Print salvo na pasta bugs

---

## BUG-002 - Erro na exibição do Resumo Mensal

### Descrição
Componente de Resumo Mensal apresenta erro de carregamento ("Network Error") ao acessar o Dashboard.

### Impacto
Usuário não consegue visualizar corretamente informações consolidadas do Dashboard.

### Severidade
Média

### Prioridade
Média

### Evidência
Print salvo na pasta bugs

---

## BUG-003 - Erro ao cadastrar categoria

### Descrição
Após preencher os dados de Descrição e Finalidade e clicar em "Salvar", o sistema apresentou erro e não concluiu o cadastro.

### Impacto
Usuário não consegue cadastrar categoria, comprometendo o fluxo principal da aplicação.

### Severidade
Alta

### Prioridade
Crítica

### Evidência
Print salvo na pasta bugs

---

## OBS-001 - Botões de difícil visualização

### Descrição
Todos os botões presentes nas telas, "Adicionar", "Salvar", "Cancelar" e "Fechar" estão com as letras em um tom muito claro, dificultando a leitura por parte do usuário.

### Evidência
Print salvo na pasta /obs/

---

## OBS-002 - Mensagens de alerta de difícil entendimento

### Descrição
Na tela de transação, alguns campos não preenchidos não exibem mensagens claras de alerta, como nos campos "Valor", "Data", "Pessoa" e "Categoria", deixando o usuário com dúvidas.

### Evidência
Print salvo na pasta /obs/

---

## OBS-003 - Componente de Resumo Mensal ultrapassando limite inferior da página

### Descrição
Na tela de Dashboard, o componente de Resumo Mensal ultrapassa o limite inferior da página, causando sobreposição visual na interface.

### Evidência
Print salvo na pasta /obs/

---

## OBS-004 - Fluxo de transações bloqueado por falhas em cadastros dependentes

Os cenários positivos de cadastro de transação não puderam ser executados devido à falha nos fluxos de cadastro de Pessoa e Categoria, que são pré-requisitos para criação de transações.

---

### Ambiente
Linux Mint / React + TypeScript / .NET 9 / SQLite