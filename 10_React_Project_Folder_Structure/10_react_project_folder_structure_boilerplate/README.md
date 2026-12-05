# 30 Days of React App: Day 10

> React 19.2.9 update: the old boilerplate used Create React App, `react-scripts`, and `npm start`; this boilerplate now uses Vite with React 19.2.9 and `createRoot`.

In the project directory, install dependencies and start the project:

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

Production checklist:

- Keep `react` and `react-dom` pinned together at `19.2.9`.
- Use `createRoot` from `react-dom/client`; do not use removed `ReactDOM.render`.
- Run `npm run build` before sharing a solution.
