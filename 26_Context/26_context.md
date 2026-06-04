# Day 26: Context API (React 19 Standards)

## Context API Overview
Context API provides a way to pass data through the component tree without having to pass props down manually at every level (prop drilling).

---

## React 19 context updates

In React 19, the Context API has been streamlined with two major improvements:
1. **Direct `<Context>` elements:** You can now use `<Context value={value}>` directly instead of `<Context.Provider value={value}>`. The `.Provider` property is deprecated.
2. **The `use()` Hook:** You can now use the new `use(Context)` API to consume contexts. Unlike `useContext()`, the `use()` function can be called conditionally or inside loops/blocks!

### Summary of Context Changes

| Feature | Old standard (React 18 and earlier) | Modern React 19 Standard |
| --- | --- | --- |
| **Provider Component** | `<MyContext.Provider value={...}>` | `<MyContext value={...}>` |
| **Consumption API** | `useContext(MyContext)` (Always top-level) | `use(MyContext)` (Can be conditional) |

---

### Implementation Example

```js
import React, { createContext, use, useState } from 'react'
import { createRoot } from 'react-dom/client'

// Create a context
const ThemeContext = createContext('light')

const App = () => {
  const [theme, setTheme] = useState('light')

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  return (
    // Modern syntax: Use ThemeContext directly instead of ThemeContext.Provider
    <ThemeContext value={theme}>
      <div className={`App ${theme}`}>
        <button onClick={toggleTheme}>Toggle Theme</button>
        <ThemeDisplay />
      </div>

> [!NOTE]
> ### 🔑 Key Topics Covered
> - **Global State**: Avoiding prop-drilling using the native Context API.
> - **React 19 context Provider**: Declaring context using the direct `<Theme>` style without `<Theme.Provider>`.
> - **use() Hook Loading**: Dynamically consuming contexts conditionally in expressions.


    </ThemeContext>
  )
}

const ThemeDisplay = () => {
  // Modern syntax: Use the 'use' hook to read the context
  const theme = use(ThemeContext)
  
  return <h1>The active theme is {theme}</h1>
}

const rootElement = document.getElementById('root')
const root = createRoot(rootElement)
root.render(<App />)
```

### Conditional Context Loading with `use()`

The `use()` hook can be placed inside an `if` block, which was impossible with `useContext`.

```js
const AdvancedDisplay = ({ showDetails }) => {
  if (showDetails) {
    // Valid in React 19!
    const theme = use(ThemeContext)
    return <p>Detailed View in Theme: {theme}</p>
  }
  return <p>Simple View</p>
}
```

## Exercise Answers

### Level 1 Solutions
1. Context API shares global data (like themes or user profiles) across components without manual prop drilling.
2. It consists of the `createContext()` API, a `<Provider>` component that supplies data, and the `useContext()` hook that consumes data.
3. Next.js 15 uses the standard `<Context>` component directly as a provider, deprecating the legacy `<Context.Provider>` syntax.
4. If a consumer component is not wrapped in a Context Provider, it returns the default value passed to `createContext(defaultValue)`.
5. Updating context values re-renders all consumer components, which can cause performance bottlenecks in high-frequency state updates.

### Level 2 Solutions
1. Theme Context Provider:
   ```jsx
   import React, { createContext, useContext, useState } from 'react';
   
   const ThemeCtx = createContext('light');
   
   export function ThemeProvider({ children }) {
     const [theme, setTheme] = useState('light');
     // React 19 / Next.js 15: Use ThemeCtx directly instead of ThemeCtx.Provider
     return (
       <ThemeCtx value={theme}>
         {children}
       </ThemeCtx>
     );
   }
   
   export function useTheme() {
     return useContext(ThemeCtx);
   }
   ```
2. Context Consumer integration:
   ```jsx
   import { useTheme } from './ThemeProvider';
   
   export default function SettingsView() {
     const theme = useTheme();
     return <div className={`p-4 ${theme === 'dark' ? 'bg-black text-white' : 'bg-white'}`}>Settings</div>;
   }
   ```
