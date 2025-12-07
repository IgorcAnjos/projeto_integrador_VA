# Configuracao e Execucao

Siga os passos abaixo para preparar o ambiente e executar o projeto.

## Pre-requisitos

- Node.js LTS
- npm ou yarn
- Expo CLI (opcional, recomendado)

## Instalacao

```bash
npm install
# ou
yarn install
```

## Execucao

```bash
npm run start
# ou
yarn start
```

Escolha a plataforma (Android, iOS, Web) conforme necessidade via Expo.

## Estrutura de Pastas

```
.
├── app.json
├── components.json
├── index.ts
├── package.json
├── src/
│   ├── App.tsx
│   ├── database/
│   ├── models/
│   └── pages/
│       ├── MainApp.tsx
│       └── projects/
└── docs/
    └── ... (documentacao)
```

## Atualizacoes

- Sempre revisar `package.json` ao adicionar ou atualizar dependencias.
- `tsconfig.json` herda configuracao base do Expo e configura alias para `@/`.
