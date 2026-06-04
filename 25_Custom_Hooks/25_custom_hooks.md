<div align="center">
  <h1> 30 Days Of React: Custom Hooks</h1>
  <a class="header-badge" target="_blank" href="https://www.linkedin.com/in/asabeneh/">
  <img src="https://img.shields.io/badge/style--5eba00.svg?label=LinkedIn&logo=linkedin&style=social">
  </a>
  <a class="header-badge" target="_blank" href="https://twitter.com/Asabeneh">
  <img alt="Twitter Follow" src="https://img.shields.io/twitter/follow/asabeneh?style=social">
  </a>

<sub>Author:
<a href="https://www.linkedin.com/in/asabeneh/" target="_blank">Asabeneh Yetayeh</a><br>
<small> October, 2020</small>
</sub>

</div>

[<< Day 24](../24_projects/24_projects.md) | [Day 26>>](../26_Context/26_context.md)

![30 Days of React banner](../images/30_days_of_react_banner_day_25.jpg)

> [!NOTE]
> ### 🔑 Key Topics Covered
> - **Reusable Logic**: Extracting shared stateful component functions into custom hooks.
> - **Custom Hook Design**: Naming conventions (usePrefix) and state/effects composition.


# Custom Hooks

> [!NOTE]
> **React 19.2 Upgrade & Modernization:** This section has been updated to follow React 19.2 standards. Legacy patterns (like `ReactDOM.render` and defaultProps for functional components) have been deprecated. Always use functional components with hooks, the modern `createRoot` API, and standard React 19 Context/Refs behaviors.

It is possible to make a custom hook on top of the available React hooks. For instance, when we fetch data we with use either fetch or axios to send an HTTP request and useEffect hooks to manage the React life cycle. Let's build useFetch custom hook on top of useEffect and useState.

We wrote this snippet of code in the previous section and we use useEffect hooks to fetch data from API. Now, let's convert this code to a custom hook. The naming convention for a custom hook is camelCase and it starts with the word use that is why we called our custom hook, useFetch.

```js
import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { createRoot } from 'react-dom/client'

const Country = ({ country: { name, flag, population } }) => {
  return (
    <div className='country'>
      <div className='country_flag'>
        <img src={flag} alt={name} />
      </div>
      <h3 className='country_name'>{name.toUpperCase()}</h3>
      <div class='country_text'>
        <p>
          <span>Population: </span>
          {population}
        </p>
      </div>
    </div>
  )
}

const App = (props) => {
  // setting initial state and method to update state
  const [data, setData] = useState([])

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    const url = 'https://restcountries.eu/rest/v2/all'
    try {
      const response = await fetch(url)
      const data = await response.json()
      setData(data)
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className='App'>
      <h1>Fetching Data Using Hook</h1>
      <h1>Calling API</h1>
      <div>
        <p>There are {data.length} countries in the api</p>
        <div className='countries-wrapper'>
          {data.map((country) => (
            <Country country={country} />
          ))}
        </div>
      </div>
    </div>
  )
}

const rootElement = document.getElementById('root')
const root = createRoot(rootElement)
root.render(<App />)
```

Create a file name useFetch.js, and import useState and useEffect. Then transfer the state, useEffect and fetchData function part of the above code to the useFetch.js.

```js
import { useState, useEffect } from 'react'

const useFetch = () => {
  const [data, setData] = useState([])

  const fetchData = async () => {
    const url = 'https://restcountries.eu/rest/v2/all'
    try {
      const response = await fetch(url)
      const data = await response.json()
      setData(data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])
}
```

Then let's make the useFetch function to take a parameter. When we fetch data the only thing which changes is the API therefore let's pass a URL parameter for the function.

```js
import { useState, useEffect } from 'react'

const useFetch = (url) => {
  const [data, setData] = useState([])

  const fetchData = async () => {
    try {
      const response = await fetch(url)
      const data = await response.json()
      setData(data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])
}

export default useFetch
```

With the above code, we should manage to fetch the data but it is advisable to put the function in the useEffect and let's move the function code the useEffect.

```js
import { useState, useEffect } from 'react'

export const useFetch = (url) => {
  const [data, setData] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(url)
        const data = await response.json()
        setData(data)
      } catch (error) {
        console.log(error)
      }
    }
    fetchData()
  }, [url])

  return data
}

export default useFetch
```

Now, let's combine everything and make it work.

```js
// index.js

import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { createRoot } from 'react-dom/client'
import useFetch from './useFetch'

const Country = ({ country: { name, flag, population } }) => {
  return (
    <div className='country'>
      <div className='country_flag'>
        <img src={flag} alt={name} />
      </div>
      <h3 className='country_name'>{name.toUpperCase()}</h3>
      <div class='country_text'>
        <p>
          <span>Population: </span>
          {population}
        </p>
      </div>
    </div>
  )
}

const App = (props) => {
  const url = 'https://restcountries.eu/rest/v2/all'
  const data = useFetch(url)

  return (
    <div className='App'>
      <h1>Custom Hooks</h1>
      <h1>Calling API</h1>
      <div>
        <p>There are {data.length} countries in the api</p>
        <div className='countries-wrapper'>
          {data.map((country) => (
            <Country country={country} />
          ))}
        </div>
      </div>
    </div>
  )
}

const rootElement = document.getElementById('root')
const root = createRoot(rootElement)
root.render(<App />)
```

The useState and useEffect hooks are most common React hooks which you use on daily bases. In addition to the basic hook, there are additional hooks which are not used often. You do not have to know how to use all the hooks. The useState, useEffect and useRef are very important hooks and it is recommended to know how to use them.

# Exercises

Note: Continue building the countries application

1 Build the following application using [countries API](https://restcountries.eu/rest/v2/all).
[DEMO](https://www.30daysofreact.com/day-23/countries-data)

🎉 CONGRATULATIONS ! 🎉

[<< Day 24](../24_projects/24_projects.md) | [Day 26>>](../26_Context/26_context.md)

## Exercise Answers

### Level 1 Solutions
1. Custom hooks are JavaScript functions whose names start with `use` and can call other React hooks. They share stateful logic between components.
2. Custom hooks can access core React hooks (like `useState`, `useEffect`, `useContext`) directly.
3. Custom hooks share stateful *logic*, not state itself. Each component that calls a custom hook gets an isolated state instance.
4. Standard custom hooks include: `useFetch`, `useAuth`, `useLocalStorage`, and `useWindowSize`.
5. Custom hooks keep component files clean, modular, and easy to maintain.

### Level 2 Solutions
1. Custom `useToggle` hook implementation:
   ```typescript
   import { useState } from 'react';
   
   export function useToggle(initialVal = false) {
     const [value, setValue] = useState(initialVal);
     const toggle = () => setValue(prev => !prev);
     return [value, toggle] as const;
   }
   ```
2. Custom `useLocalStorage` hook implementation:
   ```typescript
   import { useState } from 'react';
   
   export function useLocalStorage<T>(key: string, initialValue: T) {
     const [storedValue, setStoredValue] = useState<T>(() => {
       try {
         const item = window.localStorage.getItem(key);
         return item ? JSON.parse(item) : initialValue;
       } catch (error) {
         return initialValue;
       }
     });
     const setValue = (value: T) => {
       try {
         setStoredValue(value);
         window.localStorage.setItem(key, JSON.stringify(value));
       } catch (error) {}
     };
     return [storedValue, setValue] as const;
   }
   ```
