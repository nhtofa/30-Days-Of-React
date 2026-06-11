<div align="center">
  <h1> 30 Days Of React: Setting Up </h1>
  <a class="header-badge" target="_blank" href="https://www.linkedin.com/in/asabeneh/">
  <img src="https://img.shields.io/badge/style--5eba00.svg?label=LinkedIn&logo=linkedin&style=social">
  </a>
  <a class="header-badge" target="_blank" href="https://twitter.com/Asabeneh">
  <img alt="Twitter Follow" src="https://img.shields.io/twitter/follow/asabeneh?style=social">
  </a>

<sub>Author:
<a href="https://www.linkedin.com/in/asabeneh/" target="_blank">Asabeneh Yetayeh</a><br>
<small> October, 2020; React 19.2.7 refresh</small>
</sub>

</div>

[<< Day 2](../02_Day_Introduction_to_React/02_introduction_to_react.md) | [Day 4 >>](../04_Day_Components/04_components.md)

![30 Days of React banner](../images/30_days_of_react_banner_day_3.jpg)

---

## React 19.2.7 Update

> The original lesson used Create React App, global `react-scripts`, and `ReactDOM.render`. Those practices are removed from the working setup below. React 19.2.7 projects should use Vite or a production framework, install matching `react` and `react-dom` versions, and render with `createRoot` from `react-dom/client`.

### Modern React 19.2.7 pattern

```bash
npm create vite@latest my-react-app -- --template react
cd my-react-app
npm install react@19.2.7 react-dom@19.2.7
npm run dev
```

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
```

### Production grade practices

- Pin `react` and `react-dom` to the same version.
- Keep app secrets out of client-side `.env` files; only expose values intentionally prefixed for the build tool.
- Run `npm run build` before sharing or deploying.
- Use semantic HTML, labels, keyboard support and visible loading/error states.
- Keep source code in `src`, static files in `public`, and reusable components in feature folders.

---

- [Setting Up](#setting-up)
  - [Node](#node)
  - [NPM](#npm)
  - [Create a React 19.2.7 app with Vite](#create-a-react-1927-app-with-vite)
  - [Project files](#project-files)
  - [App entry with createRoot](#app-entry-with-createroot)
  - [Scripts](#scripts)
  - [Recommended VS Code extensions](#recommended-vs-code-extensions)
  - [Environment variables](#environment-variables)
  - [Production checklist](#production-checklist)
- [Exercises](#exercises)

# Setting Up

In the previous section, we learned JSX and rendered React from a CDN. CDN examples are useful for learning, but real projects use a build tool. For React 19.2.7, the light and beginner-friendly default is **Vite**. It starts quickly, supports modern JavaScript modules, gives hot module replacement during development, and creates optimized production builds.

## Node

Node.js is a JavaScript runtime used by the React toolchain. Install the current LTS version from [nodejs.org](https://nodejs.org/). After installing, check the versions:

```bash
node --version
npm --version
```

## NPM

NPM is the package manager installed with Node.js. It downloads packages such as React, ReactDOM, Vite, testing tools and UI libraries.

```bash
npm view react version
npm view react-dom version
```

For this refresh, both commands resolve to **19.2.7**.

## Create a React 19.2.7 app with Vite

Create a new project:

```bash
npm create vite@latest 30-days-of-react-app -- --template react
cd 30-days-of-react-app
npm install react@19.2.7 react-dom@19.2.7
npm run dev
```

Open the local URL printed by Vite. It is usually `http://localhost:5173/`.

## Project files

A small React 19.2.7 app usually starts like this:

```text
30-days-of-react-app/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    └── style.css
```

- `index.html` contains `<div id="root"></div>` and the module script that loads React.
- `src/main.jsx` is the client entry point.
- `src/App.jsx` is the first component.
- `package.json` stores dependencies and scripts.

## App entry with createRoot

React 19.2.7 uses `createRoot`; do not use removed `ReactDOM.render`.

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './style.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
```

## Scripts

The boilerplates in this repo use these scripts:

```json
{
  "scripts": {
    "dev": "vite",
    "start": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

- `npm run dev` starts the development server.
- `npm start` is kept as a familiar alias for `vite`.
- `npm run build` creates a production build in `dist`.
- `npm run preview` previews the production build locally.

## Recommended VS Code extensions

- ESLint
- Prettier
- JavaScript and TypeScript Nightly, optional
- Error Lens, optional
- GitLens, optional

## Environment variables

Vite exposes only variables that start with `VITE_` to browser code.

```bash
VITE_API_BASE_URL=https://api.example.com
```

```js
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL
```

Never put private tokens, database passwords or server secrets in client-side environment variables.

## Production checklist

Before you call a React app production-ready:

1. Run `npm run build`.
2. Test the main user flows.
3. Confirm accessible labels and keyboard navigation.
4. Add loading, error and empty states for data screens.
5. Keep bundle size reasonable and lazy-load large routes.
6. Check that API URLs and secrets are configured correctly.

## Exercises

### Exercises: Level 1

1. Install Node.js LTS.
2. Create a Vite app named `30-days-of-react-app`.
3. Pin React and ReactDOM to `19.2.7`.
4. Start the app with `npm run dev`.

### Exercises: Level 2

1. Replace the default Vite content with your own `Header`, `Main` and `Footer` components.
2. Add a `style.css` file and import it from `main.jsx`.
3. Add a loading message component and render it conditionally.

### Exercises: Level 3

1. Add a second page with React Router.
2. Create a reusable `Button` component.
3. Run `npm run build` and fix all errors.
4. Write a short note explaining why `createRoot` replaced `ReactDOM.render`.

🎉 CONGRATULATIONS ! 🎉

[<< Day 2](../02_Day_Introduction_to_React/02_introduction_to_react.md) | [Day 4 >>](../04_Day_Components/04_components.md)
