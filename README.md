# React 19.2 - Exemplos

Este projeto demonstra duas novas funcionalidades do React 19.2:

1. **Activity Component** - Componente para controlar e priorizar atividades na aplicação
2. **useEffectEvent Hook** - Hook para separar eventos de efeitos

## Instalação

```bash
npm install
```

## Executar

```bash
npm run dev
```

## Exemplos

### 1. Activity Component

O componente `<Activity>` permite quebrar sua aplicação em "atividades" que podem ser controladas e priorizadas. É uma alternativa à renderização condicional tradicional.

**Características:**
- Modo `hidden`: oculta filhos, desmonta efeitos, e adia atualizações
- Modo `visible`: mostra filhos, monta efeitos, e processa atualizações normalmente
- Permite pré-renderizar partes ocultas sem impactar performance
- Útil para pré-carregar dados, CSS e imagens em background

### 2. useEffectEvent Hook

O hook `useEffectEvent` resolve o problema de ter que incluir todas as dependências usadas em callbacks de eventos dentro de um `useEffect`, mesmo quando essas dependências não deveriam causar a re-execução do Effect.

**Problema que resolve:**
Quando você tem um `useEffect` que notifica sobre eventos de sistemas externos (como conexões de chat), valores usados dentro desses eventos (como `theme`) precisam estar nas dependências, causando reconexões desnecessárias.

**Solução:**
`useEffectEvent` separa a lógica de "evento" do Effect, permitindo que o Effect tenha apenas as dependências relacionadas à sua lógica, enquanto o evento sempre "vê" os valores mais recentes.

## Tecnologias

- React 19.2
- Vite
- ESLint com eslint-plugin-react-hooks v6









