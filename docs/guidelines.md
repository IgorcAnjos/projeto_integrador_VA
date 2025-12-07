# Boas Praticas e Convencoes

## Codigo

- Utilize TypeScript com tipagens explicitas quando agregar clareza.
- Prefira `useCallback`/`useMemo` para funcoes derivadas e computacoes intensivas.
- Mantenha estilos centralizados em objetos `StyleSheet.create`.
- Evite logica de negocios diretamente nos componentes de apresentacao; delegue a utilitarios ou modelos conforme crescer.

## Estrutura

- Componentes de pagina em `src/pages/`.
- Hooks e utilitarios podem residir em `src/hooks/` e `src/utils/` (criar conforme necessario).
- Modulos de dados: `src/database/` e modelos em `src/models/`.

## Logging

- Use a funcao `log(level, type, description)` para padronizar mensagens.
- Registre eventos criticos: inicializacao, sucesso/erro de banco, validacoes.

## Nomenclatura

- Componentes e hooks: `PascalCase`.
- Funcoes utilitarias e variaveis: `camelCase`.
- Constantes globais: `UPPER_SNAKE_CASE`.

## Estilo de Codigo

- Seguir convencoes do Prettier padrao (2 espacos, aspas duplas).
- Manter imports organizados e sem duplicidade.
- Remover codigo morto e comentarios inuteis.

## Colaboracao

- Atualize esta documentacao ao acrescentar funcionalidades.
- Registre decisoes tecnicas relevantes no `roadmap.md`.
