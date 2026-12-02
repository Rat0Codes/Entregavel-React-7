# Entregável 7 — Entrega parcial do projeto final

Esqueleto de um projeto React organizado para crescer, com Tailwind CSS, React Router, Context API, integração com a PokeAPI e tema claro/escuro persistido no navegador.

## Como executar

```bash
npm install
npm run dev
```

Para validar a versão de produção: `npm run build`.

## Estrutura de pastas

```text
src/
├── components/  # Button, Card, Header, Footer e Layout
├── contexts/    # ThemeContext
├── hooks/       # useTheme
├── pages/       # Home, Sobre e Explorador
└── services/    # api.js com a função de fetch
```

## O que foi implementado

- **Parte 1:** estrutura de pastas e planejamento do escopo em `pages/Sobre.jsx`.
- **Parte 2:** Layout com Header, Footer e Outlet; três rotas no menu; componentes `Button` e `Card`; serviço `buscarPokemon` conectado à PokeAPI.
- **Parte 3:** `ThemeContext` com alternância claro/escuro e persistência da preferência usando `localStorage`.

## Reflexão

Separar `pages`, `components` e `services` deixa cada parte do projeto com uma responsabilidade clara. As páginas organizam a tela e a navegação, os componentes reutilizáveis evitam duplicação de interface e os services concentram a comunicação com APIs. Em um projeto que cresce, essa separação facilita encontrar arquivos, testar cada parte, corrigir problemas e reutilizar código sem criar componentes gigantes e difíceis de manter.

## Link do GitHub

Será adicionado manualmente após a criação do repositório.
