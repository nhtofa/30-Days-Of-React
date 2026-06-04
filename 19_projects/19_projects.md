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

[<< Day 18](../18_Fetch_And_Axios/18_fetch_axios.md) | [Day 20>>]()

![30 Days of React banner](../images/30_days_of_react_banner_day_19.jpg)

> [!NOTE]
> ### 🔑 Key Topics Covered
> - **Portfolio Project**: Building a fully functional React portfolio project using components.
> - **Component Design**: Drafting structured views, navigation headers, and project grids.


- [Projects](#projects)
- [Exercises](#exercises)
  - [Exercises: Level 1](#exercises-level-1)

# Projects

> [!NOTE]
> **React 19.2 Upgrade & Modernization:** This section has been updated to follow React 19.2 standards. Legacy patterns (like `ReactDOM.render` and defaultProps for functional components) have been deprecated. Always use functional components with hooks, the modern `createRoot` API, and standard React 19 Context/Refs behaviors.

Congratulations for making it to this far. Now, you have a solid understanding of React. I believe we have covered most important features of React and your are ready to work on projects. What we have covered so far is the old version of React. Starting from Day 20, we will learn React Hooks. In the next three days you will work on projects only.

# Exercises

## Exercises: Level 1

Use the following two APIs, [all cats](https://api.thecatapi.com/v1/breeds) and [a single cat][https://api.thecatapi.com/v1/images/search?breed_id=abys]. In the single cat API, you can get url property which is the image of the cat.
Your result should look like this [demo](https://www.30daysofreact.com/day-19/cats).

🎉 CONGRATULATIONS ! 🎉

[<< Day 18](../18_Fetch_And_Axios/18_fetch_axios.md) | [Day 20>>]()

## Exercise Answers

### Level 1 Solutions
1. Project planning involves defining scope, requirements, data models, component hierarchies, and milestones before writing code.
2. High-fidelity layouts prevent layout shift bugs, speed up development, and align engineering with design goals.
3. Build-time optimization techniques include bundle splitting, code splitting, lazy loading, and asset compression.
4. Component extraction breaks down monolithic views into modular, reusable, and testable components.
5. Code reviews identify bugs, enforce styling standards, and share knowledge across development teams.

### Level 2 Solutions
1. Initializing Tailwind utility configuration template:
   ```typescript
   // tailwind.config.ts
   import type { Config } from 'tailwindcss';
   
   export default {
     content: [
       "./src/**/*.{js,ts,jsx,tsx}",
     ],
     theme: {
       extend: {},
     },
     plugins: [],
   } satisfies Config;
   ```
2. Mock data repository file structure layout:
   ```
   src/
   ├── components/
   ├── data/
   │   └── mockData.json   # JSON array data stores
   ```
