# Bruno Assis Pereira — Portfolio

Portfólio profissional premium desenvolvido com React 19, TypeScript, Vite e TailwindCSS.

## Tecnologias

- React 19 + TypeScript
- Vite
- TailwindCSS
- Framer Motion
- React Router
- React Helmet Async (SEO)
- EmailJS (Formulário de contato)
- Lucide React + React Icons

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy (GitHub Pages)

O projeto está configurado para publicação em `https://assyss.github.io/Assyss.github.io/`.

```bash
npm run deploy
```

### Configuração EmailJS

1. Copie `.env.example` para `.env`
2. Preencha as variáveis `VITE_EMAILJS_*` com suas credenciais do [EmailJS](https://www.emailjs.com/)

## Estrutura

```
src/
├── assets/          # Imagens e recursos estáticos
├── components/      # Componentes reutilizáveis
│   ├── ui/          # Button, Card, Timeline, etc.
│   ├── layout/      # Navbar, Footer, SocialLinks
│   └── effects/     # Animações e efeitos visuais
├── data/            # Dados estáticos (skills, projects, etc.)
├── hooks/           # Custom hooks
├── pages/           # Páginas (Home, 404)
├── sections/        # Seções da página principal
├── styles/          # Estilos globais
├── types/           # Interfaces TypeScript
└── utils/           # Utilitários
```

## Licença

MIT
