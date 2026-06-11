<div align="center">
  <h1> 30 Days Of React: React Router</h1>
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

[<< Day 16](../16_Higher_Order_Component/16_higher_order_component.md) | [Day 18 >>](../18_Fetch_And_Axios/18_fetch_axios.md)

![30 Days of React banner](../images/30_days_of_react_banner_day_17.jpg)

---

## React 19.2.7 Update

> React Router moved from the old v5 API (`Switch`, `Redirect`, `Prompt`, `component`, `render`, and `exact`) to the current v7 API. The old API is removed from the examples before the modern code below, and the replacement is `Routes`/route objects, `element`, `Navigate`, hooks, loaders, actions, and blockers.

### Modern React 19.2.7 pattern

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'

const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/about', element: <About /> },
  { path: '/challenges/:day', element: <Challenge /> },
  { path: '*', element: <Navigate to='/' replace /> },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
```

### Production grade practices

- Use route-level error boundaries for pages that load data.
- Use loaders/actions in data routers when route navigation and data fetching belong together.
- Use `Navigate` for redirects and `useNavigate` for imperative navigation after user actions.
- Use `NavLink` for navigation UI that needs an active state.
- Keep routes split by feature so pages can be lazy-loaded.
- Run `npm run build` before shipping.

---

- [React Router](#react-router)
  - [Install](#install)
  - [Creating routes](#creating-routes)
  - [Layout routes](#layout-routes)
  - [Navigation links](#navigation-links)
  - [Route parameters](#route-parameters)
  - [Redirects and not found pages](#redirects-and-not-found-pages)
  - [Loaders and actions](#loaders-and-actions)
  - [Blocking navigation](#blocking-navigation)
  - [Exercises](#exercises)

## React Router

React Router is a routing library for React applications. It lets a single page application show different screens for different URLs without asking the server for a completely new HTML page each time. In a production application, routing is more than links: routes often own page layout, data loading, form mutations, redirects, error boundaries, and code splitting.

## Install

Use the modern React 19.2.7/Vite setup and install the current router package:

```bash
npm create vite@latest router-demo -- --template react
cd router-demo
npm install react@19.2.7 react-dom@19.2.7 react-router-dom@^7.17.0
npm run dev
```

## Creating routes

A route maps a URL path to a React element. The current API uses an `element` instead of old `component` or `render` props.

```jsx
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

function Home() {
  return <h1>Home</h1>
}

function About() {
  return <h1>About</h1>
}

const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/about', element: <About /> },
])

function App() {
  return <RouterProvider router={router} />
}
```

## Layout routes

A layout route renders shared UI and an `<Outlet />` where child routes appear.

```jsx
import { Outlet } from 'react-router-dom'

function RootLayout() {
  return (
    <div>
      <header>30 Days Of React</header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
    ],
  },
])
```

## Navigation links

Use `Link` for normal navigation and `NavLink` when the active route should be styled.

```jsx
import { Link, NavLink } from 'react-router-dom'

function Navigation() {
  return (
    <nav aria-label='Main navigation'>
      <NavLink to='/'>Home</NavLink>
      <NavLink to='/about'>About</NavLink>
      <Link to='/challenges/17'>Day 17</Link>
    </nav>
  )
}
```

## Route parameters

Use `useParams` to read dynamic segments from the URL.

```jsx
import { useParams } from 'react-router-dom'

function Challenge() {
  const { day } = useParams()
  return <h1>Challenge day {day}</h1>
}

const router = createBrowserRouter([
  { path: '/challenges/:day', element: <Challenge /> },
])
```

## Redirects and not found pages

Use `Navigate` for redirects. Use a wildcard route for not found pages.

```jsx
import { Navigate } from 'react-router-dom'

const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/start', element: <Navigate to='/' replace /> },
  { path: '*', element: <NotFound /> },
])
```

## Loaders and actions

A loader reads data before a route renders. An action handles route form submissions or mutations. In production this keeps data requirements close to the route that needs them.

```jsx
import { Form, useLoaderData } from 'react-router-dom'

async function countriesLoader() {
  const response = await fetch('https://restcountries.com/v3.1/all?fields=name,capital,region,population,flags')
  if (!response.ok) throw new Error('Could not load countries')
  return response.json()
}

function Countries() {
  const countries = useLoaderData()
  return countries.map((country) => <p key={country.name.common}>{country.name.common}</p>)
}

async function contactAction({ request }) {
  const formData = await request.formData()
  return { message: `Thank you ${formData.get('name')}` }
}
```

## Blocking navigation

The old blocking component was removed. For real forms, use router blockers or framework-specific confirmation patterns and always save drafts before leaving a critical page.

```jsx
import { useBlocker } from 'react-router-dom'

function useUnsavedChangesPrompt(hasUnsavedChanges) {
  useBlocker(() => hasUnsavedChanges)
}
```

## Complete example

```jsx
import React from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
  Link,
  NavLink,
  Navigate,
  Outlet,
  useParams,
} from 'react-router-dom'

function Layout() {
  return (
    <div>
      <header>
        <h1>30 Days Of React</h1>
        <nav aria-label='Main navigation'>
          <NavLink to='/'>Home</NavLink>{' '}
          <NavLink to='/about'>About</NavLink>{' '}
          <Link to='/challenges/17'>Day 17</Link>
        </nav>
      </header>
      <Outlet />
    </div>
  )
}

function Home() {
  return <h2>Home</h2>
}

function About() {
  return <h2>About</h2>
}

function Challenge() {
  const { day } = useParams()
  return <h2>Challenge day {day}</h2>
}

function NotFound() {
  return <Navigate to='/' replace />
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'challenges/:day', element: <Challenge /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(<RouterProvider router={router} />)
```

## Exercises

### Exercises: Level 1

1. Install `react-router-dom` in a Vite React 19.2.7 app.
2. Create pages for Home, About, Contact and Challenges.
3. Add navigation with `NavLink` and style the active link.
4. Add a dynamic route `/challenges/:day` and read the day with `useParams`.

### Exercises: Level 2

1. Add a layout route with shared header and footer.
2. Add a not found route.
3. Replace one fetch inside a component with a route loader.
4. Add an error boundary for a route that can fail.

### Exercises: Level 3

1. Build a small dashboard with nested routes.
2. Add an action-based form to create a resource.
3. Add loading, error and empty states.
4. Run `npm run build` and fix all errors before pushing your solution.

🎉 CONGRATULATIONS ! 🎉

[<< Day 16](../16_Higher_Order_Component/16_higher_order_component.md) | [Day 18 >>](../18_Fetch_And_Axios/18_fetch_axios.md)
