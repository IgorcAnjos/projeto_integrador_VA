# Visao Geral

Este projeto e um aplicativo React Native criado com Expo para organizar projetos e seus artefatos relacionados. Ele utiliza SQLite local (via `expo-sqlite`) para persistir dados de projetos, tarefas (to-dos) e notas, e emprega a biblioteca de componentes `@/components/ui` baseada em @rn-primitives para padronizar a interface em plataformas iOS, Android e Web.

## Componentes Principais

- **`src/App.tsx`**: ponto de entrada da camada React; encapsula a aplicacao no `SQLiteProvider`, liberando o acesso ao banco via contexto.
- **`src/pages/MainApp.tsx`**: shell principal da aplicacao; delega a renderizacao para a pagina de projetos.
- **`src/pages/projects/index.tsx`**: pagina que lista os projetos, controla o estado local (lista carregada, modal de criacao) e integra com o modelo.
- **`src/pages/projects/components/createProjectDialog.tsx`**: modal responsavel por coletar os dados do novo projeto e acionar a insercao.
- **`src/pages/projects/components/projectItemList.tsx`**: card colapsavel que exibe detalhes do projeto com estilo ajustado pelo status.
- **`src/models/project.ts`**: camada de modelo que orquestra as operacoes de leitura/escrita, agregando to-dos e notas relacionados.
- **`src/database/`**: funcoes de acesso a dados (`projects`, `project_todos`, `project_notes`) e utilitarios compartilhados.

## Funcionalidades

- Criar projetos com titulo, descricao opcional, datas inicial/final opcionais e status restrito a `PEND`, `EXEC`, `DONE` ou `ABAN`.
- Listar projetos armazenados, exibindo-os em cards colapsaveis com cores de fundo baseadas no status.
- Carregar dados complementares de to-dos e notas para cada projeto por meio do metodo `listAllData` do modelo.
- Registrar logs estruturados para operacoes de banco (insercao, atualizacao, exclusao e inicializacao).
- Fornecer uma experiencia consistente entre plataformas, reutilizando o design system em `@/components/ui` e estilos `StyleSheet` dedicados.
