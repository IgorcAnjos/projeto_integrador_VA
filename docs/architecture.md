# Arquitetura

A aplicacao segue uma arquitetura em camadas com separacao entre UI, modelo e acesso a dados.

1. **Camada de Entrada (UI)**: componentes em `src/pages/` (por exemplo, `MainApp.tsx` e `projects/`) compoem a interface e orquestram interacoes com o usuario.
2. **Camada de Composicao**: `src/App.tsx` encapsula a aplicacao no `SQLiteProvider`, expondo o contexto do banco para toda a arvore React.
3. **Camada de Modelo**: `src/models/project.ts` expande o acesso aos dados agregando informacoes relacionadas (to-dos e notas) e expondo metodos de alto nivel.
4. **Camada de Dados**: arquivos em `src/database/` implementam o CRUD direto no SQLite, incluindo inicializacao de tabelas e utilitarios de log.
5. **Camada de Plataforma**: `index.ts` registra o componente raiz via Expo, garantindo integracao com os alvos nativos.

## Fluxo de Inicializacao

1. `index.ts` registra `App` junto ao runtime Expo.
2. `src/App.tsx` monta o `SQLiteProvider` com `app.db` e renderiza `MainApp`.
3. `MainApp` encapsula a pagina de projetos, fornecendo container seguro (`SafeAreaView`).
4. `ProjectsPage` obtem o modelo via `useProjectModel` e carrega dados na montagem.

## Gerenciamento de Estado

- `useState` controla listas e flags locais (ex.: exibir modal de criacao, estado do formulario).
- `useEffect` dispara carregamentos iniciais (busca de projetos).
- `useCallback` memoiza funcoes ligadas a eventos (refresh de lista, insercao).
- O modelo `projectModel` reusa os metodos declarados nos arquivos `project.ts`, `project-todo.ts` e `project-notes.ts` para evitar duplicacao de logica.

## Responsividade e UI

- Componentes de UI reutilizam o design system em `@/components/ui`, que abstrai variantes e estilos multiplataforma.
- Estilizacao complementar usa `StyleSheet.create` para alinhar elementos, tamanhos e alinhamentos especificos do React Native.
- Para comportamento mobile/web coerente, os componentes avaliam `Platform.select` quando necessario.
