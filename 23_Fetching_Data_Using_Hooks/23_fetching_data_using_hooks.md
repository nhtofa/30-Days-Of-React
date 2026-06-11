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
---

## React 19.2.7 Update

> Fetching in hooks should now include cancellation and stale-response protection. React 19.2.7 also supports the `use` API in Suspense-enabled frameworks and cache invalidation via modern data libraries.

### Modern React 19.2.7 pattern

```jsx
import { useEffect, useState } from 'react'

function useCountries() {
  const [state, setState] = useState({ data: [], error: null, loading: true })

  useEffect(() => {
    const controller = new AbortController()
    async function loadCountries() {
      try {
        const response = await fetch('https://restcountries.com/v3.1/all?fields=name,capital,region,population,flags', {
          signal: controller.signal,
        })
        if (!response.ok) throw new Error('Failed to load countries')
        const data = await response.json()
        setState({ data, error: null, loading: false })
      } catch (error) {
        if (error.name !== 'AbortError') setState({ data: [], error, loading: false })
      }
    }
    loadCountries()
    return () => controller.abort()
  }, [])

  return state
}
```

### Production grade practices

- Abort network requests during cleanup and guard against stale responses.
- Run `npm run build` before shipping and fix warnings instead of ignoring them.
- Use semantic HTML, labels, keyboard support and visible loading/error/empty states.
- Keep components small, pure and testable; move side effects to hooks or route/data layers.

---


- [Introducing React Hook](#introducing-react-hook)
  - [Basic Hooks](#basic-hooks)
    - [State Hook](#state-hook)
    - [Effect Hook](#effect-hook)
    - [Context Hook](#context-hook)
  - [Additional Hook](#additional-hook)
- [Exercises](#exercises)
  - [Exercises: Level 1](#exercises-level-1)

# Fetching Data Using Hooks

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
    const url = 'https://restcountries.com/v3.1/all?fields=name,capital,region,population,flags,languages,currencies'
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
