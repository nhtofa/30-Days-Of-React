# React Router v6

> [!NOTE]
> **React 19.2 Upgrade & Modernization:** This section has been updated to follow React 19.2 standards. Legacy patterns (like `ReactDOM.render` and defaultProps for functional components) have been deprecated. Always use functional components with hooks, the modern `createRoot` API, and standard React 19 Context/Refs behaviors.

## What is React Router?
React is a Single Page Application (SPA), meaning it only has one actual HTML file (`index.html`). To navigate between different views without refreshing the entire web page, we use **React Router**. 
The current production standard is **React Router v6**, which provides layout routing, loaders, actions, and uses the `createBrowserRouter` API.

---

## Old vs. New Routing Standards

| Feature | Old Practice (React Router v5) | New Production Standard (React Router v6) |
| --- | --- | --- |
| **Router Component** | `<BrowserRouter>` at root level | `createBrowserRouter([...])` passed to `<RouterProvider>` |
| **Routes Container** | `<Switch>` container | `<Routes>` container |
| **Route Syntax** | `<Route exact path="/about" component={About} />` | `<Route path="/about" element={<About />} />` (No `exact` needed) |
| **Redirects** | `<Redirect to="/home" />` | `<Navigate to="/home" replace />` |
| **Navigation Hook** | `const history = useHistory(); history.push('/about')` | `const navigate = useNavigate(); navigate('/about')` |
| **Nested Routes Layout** | Defined inside child components separately | Defined hierarchically inside paths, rendering child content with `<Outlet />` |

---

## Setting up React Router v6

First, install the package:
```sh
npm install react-router-dom
```

### Modern Configuration: Data Router (`createBrowserRouter`)
This is the recommended setup for production grade applications.

```js
import React from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider, Link, Outlet } from 'react-router-dom'

// Layout or wrapper component that displays the Navbar and sub-pages
const RootLayout = () => (
  <div className='App'>
    <nav>
      <ul>
        <li><Link to='/'>Home</Link></li>
        <li><Link to='/about'>About</Link></li>
        <li><Link to='/contact'>Contact</Link></li>
        <li><Link to='/challenges'>Challenges</Link></li>
      </ul>
    </nav>
    <hr />
    <main>
      {/* Outlet displays the component matching the active child path */}
      <Outlet />
    </main>
  </div>

> [!NOTE]
> ### 🔑 Key Topics Covered
> - **Routing Concepts**: Enabling navigation in Single Page Applications (SPAs).
> - **React Router v6**: Configuring modern createBrowserRouter and data routers.
> - **Dynamic & Nested Routes**: Working with URL parameters (useParams) and Outlet layouts.
> - **Programmatic Navigation**: Redirecting users dynamically using the useNavigate hook.


)

const Home = () => <h1>Welcome Home</h1>
const About = () => <h1>About Us</h1>
const Contact = () => <h1>Contact Us</h1>

// Define path mapping hierarchically
const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'contact', element: <Contact /> },
      { path: 'challenges', element: <h1>Choose a Challenge!</h1> }
    ]
  }
])

const rootElement = document.getElementById('root')
const root = createRoot(rootElement)
root.render(<RouterProvider router={router} />)
```

---

## Dynamic and Nested Routing with Params

In order to read variable URL parameters (e.g. `/challenges/react`), use the `useParams` hook.

```js
import React from 'react'
import { createBrowserRouter, RouterProvider, Link, useParams, Outlet } from 'react-router-dom'

const challenges = [
  { slug: 'python', name: '30 Days of Python', desc: 'Learn Python programming.' },
  { slug: 'javascript', name: '30 Days of JavaScript', desc: 'Master JS fundamentals.' },
  { slug: 'react', name: '30 Days of React', desc: 'Build reactive UIs.' }
]

const ChallengeDetail = () => {
  const { slug } = useParams()
  const challenge = challenges.find(c => c.slug === slug)

  if (!challenge) {
    return <h2>Challenge not found!</h2>
  }

  return (
    <div>
      <h2>{challenge.name}</h2>
      <p>{challenge.desc}</p>
    </div>
  )
}

const ChallengesLayout = () => (
  <div>
    <h1>30 Days of React Challenges</h1>
    <div style={{ display: 'flex', gap: '20px' }}>
      <ul>
        {challenges.map(c => (
          <li key={c.slug}>
            <Link to={`/challenges/${c.slug}`}>{c.name}</Link>
          </li>
        ))}
      </ul>
      <div style={{ borderLeft: '1px solid gray', paddingLeft: '10px' }}>
        <Outlet />
      </div>
    </div>
  </div>
)
```

We map this structure inside `createBrowserRouter`:
```js
const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { 
        path: 'challenges', 
        element: <ChallengesLayout />,
        children: [
          { path: ':slug', element: <ChallengeDetail /> }
        ]
      }
    ]
  }
])
```

---

## Programmatic Navigation with `useNavigate`

Sometimes you need to trigger redirects after an event (like a form submission). Use the `useNavigate` hook.

```js
import { useNavigate } from 'react-router-dom'

const LoginButton = () => {
  const navigate = useNavigate()

  const handleLogin = () => {
    // Perform authentication logic...
    navigate('/challenges')
  }

  return <button onClick={handleLogin}>Log In</button>
}
```

# Exercises

## Exercises: Level 1
1. What is the difference between Single Page Applications and Multi-Page Applications?
2. What are the key features of React Router v6?
3. How does `createBrowserRouter` differ from `<BrowserRouter>`?
4. What is the purpose of the `<Outlet />` component in layout routing?
5. How do you extract dynamic parameters from a URL using React Router?

## Exercises: Level 2
1. Create a modern header/nav bar that links to: Home, About, Contact, and a User profile page.
2. Implement a route `/user/:username` that prints the custom username on screen.
3. Add a page-not-found route wildcard (`path: '*'`) that shows a custom `NotFound` component.

🎉 CONGRATULATIONS ! 🎉

## Exercise Answers

### Level 1 Solutions
1. React Router is a declarative routing library that handles browser URL synchronization and view routing in single-page apps.
2. `<BrowserRouter>` uses standard URLs (e.g., `/profile`) using browser history APIs. `<HashRouter>` uses URL hashes (e.g., `/#/profile`) to handle client-side routing on static servers.
3. Renders the matching route components. Renders a fallback route if no path match is found.
4. Import and use the `<Link>` or `<NavLink>` components to prevent full page reloads.
5. Dynamic route parameters are defined using a colon prefix: `<Route path="/users/:id" />`.

### Level 2 Solutions
1. Configured Router instance wrapper:
   ```jsx
   import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
   
   export default function AppRouter() {
     return (
       <BrowserRouter>
         <nav className="flex gap-4 p-4">
           <Link to="/">Home</Link>
           <Link to="/about">About</Link>
         </nav>
         <Routes>
           <Route path="/" element={<div>Home View</div>} />
           <Route path="/about" element={<div>About View</div>} />
         </Routes>
       </BrowserRouter>
     );
   }
   ```
2. Resolving dynamic route parameters:
   ```jsx
   import { useParams } from 'react-router-dom';
   
   export default function UserView() {
     const { id } = useParams();
     return <h2>Viewing Profile Details for ID: {id}</h2>;
   }
   ```
