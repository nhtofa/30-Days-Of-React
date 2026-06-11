# React 19.2.7 Production Guide for 30 Days Of React

> Migration summary: the original course was written around React 16.13.1, Create React App, `ReactDOM.render`, React Router v5 and class-heavy examples. This repo now teaches React 19.2.7: Vite, `createRoot`, hook-first components, React Actions, modern Router APIs, abortable data fetching, accessibility and build verification.

## Baseline stack

```bash
npm create vite@latest my-react-app -- --template react
cd my-react-app
npm install react@19.2.7 react-dom@19.2.7
npm run dev
npm run build
```

## App entry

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

## Removed or deprecated patterns to avoid

| Old pattern | React 19.2.7 replacement | Why |
| --- | --- | --- |
| `ReactDOM.render(<App />, root)` | `createRoot(root).render(<App />)` | `ReactDOM.render` was removed from the modern client API. |
| Create React App / `react-scripts` | Vite or a production framework | CRA is no longer the recommended React starter. |
| React Router v5 `Switch`, `Redirect`, `component`, `exact` | v7 `Routes`, `Route element`, `Navigate`, loaders/actions | Router APIs changed and support data-aware routing. |
| `findDOMNode` | `ref` on the DOM node or forwarded/passed refs | `findDOMNode` is removed/deprecated and breaks encapsulation. |
| Class components for new features | Function components and hooks | Hooks compose behavior better and match modern docs. |
| Fetch without cleanup | `AbortController`, cache/data library, or framework loader | Prevents memory leaks, race conditions and stale UI. |

## React 19.2.7 features worth practicing

- **Actions and form Actions** for async mutations, pending state and error handling.
- **`useActionState`**, **`useFormStatus`** and **`useOptimistic`** for production forms.
- **`useEffectEvent`** for effect code that must read latest values without re-running the effect.
- **`<Activity />`** for hiding/restoring UI while preserving state.
- **`cacheSignal`** and server-oriented APIs when using a React Server Components framework.
- **`<Context value={...}>`** provider shorthand and **`ref` as a prop** for simpler component APIs.

## Production checklist

- Run `npm run build` and fix errors before push.
- Add tests for user behavior, custom hooks and critical data transformations.
- Use semantic HTML, labels, ARIA only when needed, keyboard support and visible focus states.
- Show loading, error and empty states for every async screen.
- Abort or deduplicate network requests and do not store secrets in client code.
- Use stable list keys from data IDs; avoid index keys for dynamic lists.
- Profile before memoizing; use `memo`, `useMemo` and `useCallback` only for measured problems.
