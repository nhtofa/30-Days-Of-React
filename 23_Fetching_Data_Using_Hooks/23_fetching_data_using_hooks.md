<div align="center">
  <h1> 30 Days Of React: Fetching Data Using Hooks</h1>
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

[<< Day 22](../22_Form_Using_Hooks/22_form_using_hooks.md) | [Day 24>>](../24_projects/24_projects.md)

![30 Days of React banner](../images/30_days_of_react_banner_day_23.jpg)

> [!NOTE]
> ### 🔑 Key Topics Covered
> - **Data Hooks**: Combining state and effect hooks to pull remote JSON data.
> - **Loading & Errors**: Implementing UX patterns for loading animations and network error handling.


- [Introducing React Hook](#introducing-react-hook)
  - [Basic Hooks](#basic-hooks)
    - [State Hook](#state-hook)
    - [Effect Hook](#effect-hook)
    - [Context Hook](#context-hook)
  - [Additional Hook](#additional-hook)
- [Exercises](#exercises)
  - [Exercises: Level 1](#exercises-level-1)

# Fetching Data Using Hooks

> [!NOTE]
> **React 19.2 Upgrade & Modernization:** This section has been updated to follow React 19.2 standards. Legacy patterns (like `ReactDOM.render` and defaultProps for functional components) have been deprecated. Always use functional components with hooks, the modern `createRoot` API, and standard React 19 Context/Refs behaviors.

In the previous sections, you have learned how to fetch data using fetch and axios. In this section , we will use the useEffect hook to fetch data. We can use fetch or axios but I prefer to use axios. In React hooks, you don't have to use componentDidMount life cycle separately to fetch data. The useEffect has incorporate the React life cycle methods(mounting, updating and unmounting). Let's convert the code we wrote on day 18 to React hooks. We need to import the useEffect from react. The useEffect takes to argument that is a callback and an array. If the array is empty it behaves as componentDidMount life cycle where if the array has other properties, it will behave as updating too.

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

# Exercises

🎉 CONGRATULATIONS ! 🎉

[<< Day 22](../22_Form_Using_Hooks/22_form_using_hooks.md) | [Day 24>>](../24_projects/24_projects.md)

## Exercise Answers

### Level 1 Solutions
1. Side-effects (like data fetching) are handled inside the `useEffect` hook.
2. To prevent infinite loops, pass an empty dependency array `[]` (to fetch only on mount) or add specific query variables.
3. Use state variables to track request status (e.g. `isLoading`, `error`, `data`), displaying loaders or error messages based on these flags.
4. Implement clean-up functions inside `useEffect` (such as calling AbortController) to cancel pending fetch requests.
5. In modern production apps, use libraries like React Query or RTK Query for automated caching, retries, and offline support.

### Level 2 Solutions
1. Fetching data in useEffect:
   ```jsx
   import { useState, useEffect } from 'react';
   export default function FetchList() {
     const [users, setUsers] = useState([]);
     useEffect(() => {
       fetch('https://jsonplaceholder.typicode.com/users')
         .then(res => res.json())
         .then(data => setUsers(data));
     }, []);
     return (
       <ul>
         {users.map(u => <li key={u.id}>{u.name}</li>)}
       </ul>
     );
   }
   ```
2. Displaying loading spinner indicators:
   ```jsx
   import { useState, useEffect } from 'react';
   export default function UserLoader() {
     const [loading, setLoading] = useState(true);
     useEffect(() => {
       setTimeout(() => setLoading(false), 2000);
     }, []);
     if (loading) return <div>Loading...</div>;
     return <div>Content Loaded.</div>;
   }
   ```
