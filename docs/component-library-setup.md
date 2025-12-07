Biblioteca de componentes baseada em @rn-primitives e lucide-react-native para Expo/React Native com TypeScript.

Dependências necessárias (conforme `package.json`):
- react 19.2.1
- react-native 0.81.5
- expo ~54
- @rn-primitives/* (accordion, dialog, collapsible, etc.)
- lucide-react-native
- class-variance-authority + tailwind-merge (para variantes com `cn`)
- nativewind + tailwindcss (para suporte a `className` quando aplicavel)
- react-native-reanimated ~3.17
- react-native-screens ^4.18
- react-native-safe-area-context ^5.4

Estrutura de arquivos:
- Componentes em `@/components/ui` inspirados nos primitivos do Radix, adaptados para React Native.
- Utilitários compartilhados em `@/lib` (ex.: `cn`).
- Paginas e fluxos em `src/pages/`.

Configurações relevantes:
- `tsconfig.json` estende `expo/tsconfig.base` e define alias `@/*` para `src`.
- `components.json` configura aliases compatíveis com o gerador da shadcn/ui.
- `tailwind.config.ts` (raiz do projeto) aponta para `App.tsx` e `components/**/*` para resolver classes do Nativewind.
- `global.css` importa diretivas do Tailwind quando renderizando no ambiente web.

Uso dos componentes:
1. Importar diretamente de `@/components/ui` (por exemplo, `Button`, `Text`, `Collapsible`).
2. Fornecer icones via `lucide-react-native` ou componentes customizados.
3. Estender variantes com `buttonVariants`, `textVariants` etc., respeitando os tipos fornecidos.

Checklist para novos componentes:
- Basear-se no primitivo correspondente em @rn-primitives quando disponivel.
- Expor `className` apenas quando o primitivo suportar Nativewind; caso contrario, fornecer estilos via `StyleSheet`.
- Garantir cobertura multiplataforma com `Platform.select` quando necessario.
- Acrescentar typings e reexportar `VariantProps` quando fizer sentido para reutilizacao.
