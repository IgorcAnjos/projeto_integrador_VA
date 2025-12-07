# Fluxo de Dados

Este documento descreve como as informacoes circulam na aplicacao de gerenciamento de projetos.

## Criacao de Projetos

1. Usuario abre o modal de criacao (`CreateProjectDialog`).
2. Campos sao preenchidos e armazenados em `projectData` via estado local.
3. Ao acionar "Adicionar":
   - O componente normaliza valores opcionais (datas e descricao).
   - Chama `handleCreateProject`, que delega ao modelo `useProjectModel().insert`.
4. O modelo insere o registro na tabela `projects` usando `insertProject`.
5. Ao concluir, `refreshProjectList` recarrega os projetos pela funcao `listAllData`.

## Carregamento de Projetos

1. `ProjectsPage` monta e chama `refreshProjectList` dentro de um `useEffect` inicial.
2. O modelo `listAllData` busca projetos (`listProjects`) e, para cada um, agrega:
   - To-dos (`listProjectTodos`)
   - Notas (`listProjectNotes`)
3. O estado `projectList` e atualizado com os dados completos, exibindo-os na lista.

## Uso do Modal de Criacao

- Estado `showCreateProjectDialog` controla a exibicao do modal.
- Ao fechar o modal, o estado e redefinido para `false`.
- O modal utiliza componentes de UI (`Button`, `Text`, `TextInput`) integrados ao design system.

## Exclusao/Atualizacao (Futuro)

- O modelo expõe `update` e `delete`, prontos para serem conectados à UI quando houver fluxos de edicao e remocao.
- A documentacao deve ser atualizada quando esses fluxos forem implementados na interface.

## Logs e Monitoramento

- Funcoes de acesso a dados utilizam `log(level, type, description)` para registrar eventos de insercao, atualizacao e erros.
- Isso facilita depuracao e auditoria básica das operacoes executadas.
