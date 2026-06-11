<div align="center">
  <h1> 30 Days Of React: Projects</h1>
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

[<< Day 23](../23_Fetching_Data_Using_Hooks/23_fetching_data_using_hooks.md) | [Day 25>>](../25_Custom_Hooks/25_custom_hooks.md)

![30 Days of React banner](../images/30_days_of_react_banner_day_24.jpg)
---

## React 19.2.7 Update

> Project work should use React 19.2.7 production habits: component boundaries, route/data separation, accessibility, error states, tests, and a verified production build.

### Modern React 19.2.7 pattern

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

function App() {
  return <main>30 Days Of React with React 19.2.7</main>
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
```

### Production grade practices

- Run `npm run build` before shipping and fix warnings instead of ignoring them.
- Use semantic HTML, labels, keyboard support and visible loading/error/empty states.
- Keep components small, pure and testable; move side effects to hooks or route/data layers.

---


# Project Using React Hooks

# Exercises

1 Build the following application using [countries API](https://restcountries.com/v3.1/all?fields=name,capital,region,population,flags,languages,currencies).
[DEMO](https://www.30daysofreact.com/day-23/countries-data)

🎉 CONGRATULATIONS ! 🎉

[<< Day 23](../23_Fetching_Data_Using_Hooks/23_fetching_data_using_hooks.md) | [Day 25>>](../25_Custom_Hooks/25_custom_hooks.md)
