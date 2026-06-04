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

> [!NOTE]
> ### 🔑 Key Topics Covered
> - **Advanced Projects**: Integrating custom functionality and API integrations in projects.
> - **Application Flow**: Refining layout transitions, loading boundaries, and local storage state.


# Project Using React Hooks

> [!NOTE]
> **React 19.2 Upgrade & Modernization:** This section has been updated to follow React 19.2 standards. Legacy patterns (like `ReactDOM.render` and defaultProps for functional components) have been deprecated. Always use functional components with hooks, the modern `createRoot` API, and standard React 19 Context/Refs behaviors.

# Exercises

1 Build the following application using [countries API](https://restcountries.eu/rest/v2/all).
[DEMO](https://www.30daysofreact.com/day-23/countries-data)

🎉 CONGRATULATIONS ! 🎉

[<< Day 23](../23_Fetching_Data_Using_Hooks/23_fetching_data_using_hooks.md) | [Day 25>>](../25_Custom_Hooks/25_custom_hooks.md)

## Exercise Answers

### Level 1 Solutions
1. Application planning maps out scope, features, components, and milestones before writing code.
2. High-fidelity layouts prevent layout shift bugs, speed up development, and align engineering with design goals.
3. Optimizations include code splitting, bundle splitting, lazy loading, and asset compression.
4. Component extraction breaks down monolithic views into modular, reusable, and testable components.
5. Code reviews identify bugs, enforce styling standards, and share knowledge across development teams.

### Level 2 Solutions
1. Initializing state hook counters:
   ```jsx
   import { useState } from 'react';
   export default function Scoreboard() {
     const [score, setScore] = useState(0);
     return (
       <div>
         <h2>Score: {score}</h2>
         <button onClick={() => setScore(score + 1)}>Increment</button>
       </div>
     );
   }
   ```
2. Mock JSON data rendering:
   ```jsx
   const dataList = [{ id: 1, name: 'Item A' }];
   export default function MockRenderer() {
     return (
       <ul>
         {dataList.map(item => <li key={item.id}>{item.name}</li>)}
       </ul>
     );
   }
   ```
