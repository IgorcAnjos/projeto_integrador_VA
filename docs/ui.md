# Interface do Usuario

A experiencia do usuario concentra-se na pagina de projetos, acessada por meio de `MainApp`.

## MainApp (`src/pages/MainApp.tsx`)

- Envolve a aplicacao em um `SafeAreaView` com fundo neutro.
- Renderiza `ProjectsPage` como conteudo principal.

## ProjectsPage (`src/pages/projects/index.tsx`)

- Exibe o titulo "Projetos" no topo.
- Carrega os dados utilizando o modelo retornado por `useProjectModel`.
- Apresenta dois estados:
  - **Lista preenchida**: renderiza um `FlatList` dentro de `ScrollView`, exibindo cada item via `ProjectItemList`.
  - **Estado vazio**: mostra a mensagem "Ainda nao estamos acompanhando nenhum projeto".
- Disponibiliza um botao flutuante com sinal de "+" que abre o modal de criacao (`CreateProjectDialog`).

## CreateProjectDialog (`src/pages/projects/components/createProjectDialog.tsx`)

- Modal centralizado com campos `TextInput` para titulo, descricao e datas.
- Persistencia acionada por botao "Adicionar", que envia os dados normalizados ao modelo.
- Possui botao de fechamento circular no canto superior direito.

## ProjectItemList (`src/pages/projects/components/projectItemList.tsx`)

- Utiliza o componente `Collapsible` do design system.
- O card exibe id, titulo, descricao, data final e status do projeto.
- A cor de fundo varia conforme o status (`PEND` = amarelo, `EXEC` = verde, `ABAN` = vermelho, `DONE` = azul).
- Permite expandir para uma secao colapsavel com placeholders para notas e checklist.

## Design System

- Components importados de `@/components/ui` (Botao, Texto, Collapsible) garantem visual consistente.
- Estilizacao complementar usa `StyleSheet.create` para alinhar elementos, tamanhos e alinhamentos especificos do React Native.
