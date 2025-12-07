# Banco de Dados

A aplicacao utiliza SQLite embarcado por meio de `expo-sqlite`. Todas as operacoes sao assincronas e executadas via helpers definidos em `src/database/`. A entidade `projects` e o ponto central e agrega relacionamentos com `project_todos` e `project_notes`.

## Esquema Geral

A estrutura atual contempla tres tabelas principais.

### Tabela `projects`

| Coluna         | Tipo    | Restricoes                                               | Descricao                          |
|----------------|---------|----------------------------------------------------------|------------------------------------|
| `id`           | INTEGER | PK AUTOINC                                               | Identificador do projeto           |
| `title`        | TEXT    | NOT NULL                                                 | Titulo do projeto                  |
| `description`  | TEXT    | NULL                                                      | Descricao opcional                 |
| `initial_date` | TEXT    | NULL                                                      | Data inicial (`YYYY-MM-DD`)        |
| `final_date`   | TEXT    | NULL                                                      | Data final (`YYYY-MM-DD`)          |
| `status`       | TEXT    | NOT NULL, CHECK `('PEND','EXEC','DONE','ABAN')`          | Status do projeto                  |

### Tabela `project_todos`

| Coluna         | Tipo    | Restricoes                                               | Descricao                          |
|----------------|---------|----------------------------------------------------------|------------------------------------|
| `id`           | INTEGER | PK AUTOINC                                               | Identificador do todo              |
| `project_id`   | INTEGER | NOT NULL, FK -> `projects(id)` ON DELETE CASCADE         | Projeto associado                  |
| `description`  | TEXT    | NOT NULL                                                 | Descricao da atividade             |
| `status`       | TEXT    | NOT NULL, CHECK `('PEND','EXEC','DONE','ABAN')`          | Status do todo                     |

### Tabela `project_notes`

| Coluna         | Tipo    | Restricoes                                               | Descricao                          |
|----------------|---------|----------------------------------------------------------|------------------------------------|
| `id`           | INTEGER | PK AUTOINC                                               | Identificador da nota              |
| `project_id`   | INTEGER | NOT NULL, FK -> `projects(id)` ON DELETE CASCADE         | Projeto associado                  |
| `level`        | TEXT    | NOT NULL (valores aceitos: `LOW`, `MED`, `HIGH`)         | Nivel da nota                      |
| `image`        | TEXT    | NULL                                                      | Imagem em base64                   |

## Arquivos de Referencia

- `src/database/common.ts`: funcoes utilitarias e tipos compartilhados (`StatusCode`, `log`, `useDatabase`).
- `src/database/index.ts`: rotina `initializeDatabase` que garante todas as tabelas e ativacao de `foreign_keys`.
- `src/database/project.ts`: CRUD da tabela `projects`.
- `src/database/project-todo.ts`: CRUD da tabela `project_todos`.
- `src/database/project-notes.ts`: CRUD da tabela `project_notes`.

## Operacoes Disponiveis

### Projects (`project.ts`)
- `createProjectsTable`
- `insertProject`
- `listProjects`
- `getProjectById`
- `updateProject`
- `deleteProject`

### Project Todos (`project-todo.ts`)
- `createProjectTodosTable`
- `insertProjectTodo`
- `listProjectTodos`
- `getProjectTodoById`
- `updateProjectTodo`
- `deleteProjectTodo`

### Project Notes (`project-notes.ts`)
- `createProjectNotesTable`
- `insertProjectNote`
- `listProjectNotes`
- `getProjectNoteById`
- `updateProjectNote`
- `deleteProjectNote`

## Regras de Status

Os campos `status` das tabelas `projects` e `project_todos` aceitam somente os valores:

- `PEND` (pendente)
- `EXEC` (em execucao)
- `DONE` (concluido)
- `ABAN` (abandonado)

Valores diferentes resultarao em erro devido as `CHECK` constraints do banco.

## Nivel de Notas

A tabela `project_notes` valida o campo `level` em codigo (ver `validateLevel`). Valores aceitos:

- `LOW`
- `MED`
- `HIGH`

## Armazenamento de Imagem

O campo `image` em `project_notes` aceita strings base64 para armazenar anexos leves.

## Inicializacao

`initializeDatabase` deve ser chamada ao iniciar a aplicacao; ela ativa `foreign_keys` e garante a criacao das tabelas.
